import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  checkEarlyAccessRateLimit,
  extractTrustedClientIp,
  hashClientIdentifier,
  parseUpstashConfig,
} from "./rate-limit.ts";

const VERCEL_UPSTASH_ENV: Record<string, string | undefined> = {
  VERCEL: "1",
  UPSTASH_REDIS_REST_URL: "https://example-redis.upstash.io/",
  UPSTASH_REDIS_REST_TOKEN: "upstash-test-token",
};

const NON_VERCEL_UPSTASH_ENV: Record<string, string | undefined> = {
  UPSTASH_REDIS_REST_URL: "https://example-redis.upstash.io/",
  UPSTASH_REDIS_REST_TOKEN: "upstash-test-token",
};

describe("trusted client IP extraction", () => {
  it("extracts x-real-ip on Vercel and ignores spoofed x-forwarded-for", () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-forwarded-for": "1.2.3.4, 5.6.7.8",
        "x-real-ip": "203.0.113.42",
      },
    });

    const ip = extractTrustedClientIp(req, { VERCEL: "1" });
    assert.equal(ip, "203.0.113.42");

    const hashed = hashClientIdentifier(ip);
    assert.equal(hashed.length, 32);
    assert.equal(hashed.includes("203.0.113.42"), false);
  });

  it("falls back to x-vercel-forwarded-for on Vercel (IPv4 and IPv6) and uses rightmost hop", () => {
    const ipv6Req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-vercel-forwarded-for": "2001:db8::42",
      },
    });
    assert.equal(extractTrustedClientIp(ipv6Req, { VERCEL: "1" }), "2001:db8::42");

    const multiHopReq = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-vercel-forwarded-for": "1.1.1.1, 198.51.100.88",
      },
    });
    assert.equal(
      extractTrustedClientIp(multiHopReq, { VERCEL: "1" }),
      "198.51.100.88"
    );
  });

  it("never trusts x-forwarded-for alone, even on Vercel", () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-forwarded-for": "198.51.100.25",
      },
    });

    assert.equal(extractTrustedClientIp(req, { VERCEL: "1" }), null);
  });

  it("never trusts spoofed IP headers outside Vercel (VERCEL !== 1)", () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-real-ip": "203.0.113.10",
        "x-vercel-forwarded-for": "203.0.113.11",
        "x-forwarded-for": "203.0.113.12",
      },
    });

    assert.equal(extractTrustedClientIp(req, {}), null);
    assert.equal(extractTrustedClientIp(req, { VERCEL: "0" }), null);
  });

  it("rejects malformed or non-IP values in forwarding headers", () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-real-ip": "not-an-ip; DROP TABLE",
        "x-vercel-forwarded-for": "spoofed-host.example",
      },
    });

    assert.equal(extractTrustedClientIp(req, { VERCEL: "1" }), null);
  });
});

describe("durable rate limiting (Upstash Redis REST)", () => {
  it("skips enforcement without calling fetch when Upstash config is absent", async () => {
    let called = false;
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: { "x-real-ip": "203.0.113.42" },
    });

    assert.equal(parseUpstashConfig({}), null);

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: { VERCEL: "1" },
      fetchImpl: async () => {
        called = true;
        return new Response(null, { status: 200 });
      },
    });

    assert.equal(called, false);
    assert.equal(result.enforced, false);
    assert.equal(result.allowed, true);
  });

  it("skips Redis without using a shared 'unknown' key when IP information is missing", async () => {
    let called = false;
    const logged: Array<{ message: string; meta?: Record<string, unknown> }> = [];
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: VERCEL_UPSTASH_ENV,
      fetchImpl: async () => {
        called = true;
        return new Response(null, { status: 200 });
      },
      logError: (message, meta) => logged.push({ message, meta }),
    });

    assert.equal(called, false);
    assert.equal(result.enforced, false);
    assert.equal(result.allowed, true);
    assert.equal(logged.length, 1);
    assert.equal(logged[0]?.meta?.onVercel, true);
  });

  it("ignores spoofed headers outside Vercel and does not hit Redis with attacker-controlled keys", async () => {
    let called = false;
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-real-ip": "1.2.3.4",
        "x-vercel-forwarded-for": "5.6.7.8",
        "x-forwarded-for": "9.10.11.12",
      },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: NON_VERCEL_UPSTASH_ENV,
      fetchImpl: async () => {
        called = true;
        return new Response(null, { status: 200 });
      },
      logError: () => undefined,
    });

    assert.equal(called, false);
    assert.equal(result.enforced, false);
    assert.equal(result.allowed, true);
  });

  it("allows legitimate trusted Vercel traffic within window and never sends raw IP", async () => {
    let capturedBody = "";
    let capturedAuth = "";

    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-forwarded-for": "9.9.9.9",
        "x-real-ip": "198.51.100.25",
      },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: VERCEL_UPSTASH_ENV,
      maxRequests: 10,
      windowMs: 900_000,
      fetchImpl: async (_input, init) => {
        capturedBody = String(init?.body ?? "");
        capturedAuth =
          (init?.headers as Record<string, string>)?.Authorization ?? "";
        return new Response(JSON.stringify({ result: [3, 840_000] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      },
    });

    const expectedHash = hashClientIdentifier("198.51.100.25");
    const spoofedHash = hashClientIdentifier("9.9.9.9");

    assert.equal(capturedAuth, "Bearer upstash-test-token");
    assert.equal(capturedBody.includes("198.51.100.25"), false);
    assert.equal(capturedBody.includes(expectedHash), true);
    assert.equal(capturedBody.includes(spoofedHash), false);
    assert.equal(result.enforced, true);
    assert.equal(result.allowed, true);
    assert.equal(result.remaining, 7);
    assert.equal(result.retryAfterSeconds, 0);
  });

  it("blocks trusted Vercel requests exceeding the limit with accurate Retry-After seconds", async () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: { "x-vercel-forwarded-for": "198.51.100.99" },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: VERCEL_UPSTASH_ENV,
      maxRequests: 10,
      windowMs: 900_000,
      fetchImpl: async () =>
        new Response(JSON.stringify({ result: [11, 125_400] }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
    });

    assert.equal(result.enforced, true);
    assert.equal(result.allowed, false);
    assert.equal(result.remaining, 0);
    assert.equal(result.retryAfterSeconds, 126);
  });

  it("fails open on transient Upstash outages without leaking tokens or raw IPs", async () => {
    const logged: Array<{ message: string; meta?: Record<string, unknown> }> = [];
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: { "x-real-ip": "198.51.100.77" },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: VERCEL_UPSTASH_ENV,
      fetchImpl: async () => new Response("Internal error", { status: 500 }),
      logError: (message, meta) => logged.push({ message, meta }),
    });

    assert.equal(result.enforced, false);
    assert.equal(result.allowed, true);
    assert.equal(logged.length, 1);
    assert.equal(JSON.stringify(logged).includes("198.51.100.77"), false);
    assert.equal(JSON.stringify(logged).includes("upstash-test-token"), false);
  });
});
