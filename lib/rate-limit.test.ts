import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  checkEarlyAccessRateLimit,
  extractClientIdentifier,
  hashClientIdentifier,
  parseUpstashConfig,
} from "./rate-limit.ts";

const UPSTASH_ENV: Record<string, string | undefined> = {
  UPSTASH_REDIS_REST_URL: "https://example-redis.upstash.io/",
  UPSTASH_REDIS_REST_TOKEN: "upstash-test-token",
};

describe("durable rate limiting (Upstash Redis REST)", () => {
  it("extracts client IP from Vercel/proxy headers and hashes it cleanly", () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: {
        "x-vercel-forwarded-for": "203.0.113.42, 198.51.100.1",
      },
    });
    const ip = extractClientIdentifier(req);
    assert.equal(ip, "203.0.113.42");

    const hashed = hashClientIdentifier(ip);
    assert.equal(hashed.length, 32);
    assert.equal(hashed.includes("203.0.113.42"), false);
  });

  it("skips enforcement without calling fetch when Upstash config is absent", async () => {
    let called = false;
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
    });

    assert.equal(parseUpstashConfig({}), null);

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: {},
      fetchImpl: async () => {
        called = true;
        return new Response(null, { status: 200 });
      },
    });

    assert.equal(called, false);
    assert.equal(result.enforced, false);
    assert.equal(result.allowed, true);
  });

  it("allows legitimate traffic within the configured window and never sends raw IP", async () => {
    let capturedBody = "";
    let capturedAuth = "";

    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: { "x-forwarded-for": "198.51.100.25" },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: UPSTASH_ENV,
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

    assert.equal(capturedAuth, "Bearer upstash-test-token");
    assert.equal(capturedBody.includes("198.51.100.25"), false);
    assert.equal(result.enforced, true);
    assert.equal(result.allowed, true);
    assert.equal(result.remaining, 7);
    assert.equal(result.retryAfterSeconds, 0);
  });

  it("blocks requests exceeding the limit with accurate Retry-After seconds", async () => {
    const req = new Request("http://localhost/api/early-access", {
      method: "POST",
      headers: { "x-real-ip": "198.51.100.99" },
    });

    const result = await checkEarlyAccessRateLimit({
      request: req,
      env: UPSTASH_ENV,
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
      env: UPSTASH_ENV,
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
