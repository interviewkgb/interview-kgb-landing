import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BREVO_DOI_ENDPOINT,
  CONFIRMATION_SUCCESS_MESSAGE,
  handleEarlyAccessSubmission,
  isValidEmail,
  normalizeEmail,
  parseBrevoConfig,
  parsePositiveInteger,
} from "./brevo-doi.ts";

const VALID_ENV: Record<string, string | undefined> = {
  BREVO_API_KEY: "xkeysib-test-secret-key",
  BREVO_WISHLIST_LIST_ID: "3",
  BREVO_DOI_TEMPLATE_ID: "42",
  BREVO_SUCCESS_URL: "https://interviewkgb.com/confirmation-success",
};

describe("email & config validation helpers", () => {
  it("normalizes email by trimming whitespace and lowercasing", () => {
    assert.equal(normalizeEmail("  Jane.Doe+Beta@Example.COM \n"), "jane.doe+beta@example.com");
  });

  it("validates well-formed and malformed email addresses", () => {
    assert.equal(isValidEmail("engineer@company.io"), true);
    assert.equal(isValidEmail("  USER@Sub.Domain.DEV "), true);
    assert.equal(isValidEmail(""), false);
    assert.equal(isValidEmail("   "), false);
    assert.equal(isValidEmail("not-an-email"), false);
    assert.equal(isValidEmail("missing-domain@"), false);
    assert.equal(isValidEmail("missing-tld@localhost"), false);
    assert.equal(isValidEmail("has space@example.com"), false);
  });

  it("parses strict positive integers only", () => {
    assert.equal(parsePositiveInteger("3"), 3);
    assert.equal(parsePositiveInteger(" 42 "), 42);
    assert.equal(parsePositiveInteger("0"), null);
    assert.equal(parsePositiveInteger("-5"), null);
    assert.equal(parsePositiveInteger("3.14"), null);
    assert.equal(parsePositiveInteger("3abc"), null);
    assert.equal(parsePositiveInteger(undefined), null);
  });

  it("rejects missing or invalid Brevo environment variables", () => {
    const missing = parseBrevoConfig({});
    assert.equal(missing.ok, false);
    if (!missing.ok) {
      assert.deepEqual(missing.invalidVars, [
        "BREVO_API_KEY",
        "BREVO_WISHLIST_LIST_ID",
        "BREVO_DOI_TEMPLATE_ID",
        "BREVO_SUCCESS_URL",
      ]);
    }

    const badUrl = parseBrevoConfig({
      ...VALID_ENV,
      BREVO_SUCCESS_URL: "javascript:alert(1)",
    });
    assert.equal(badUrl.ok, false);
    if (!badUrl.ok) {
      assert.deepEqual(badUrl.invalidVars, ["BREVO_SUCCESS_URL"]);
    }
  });
});

describe("handleEarlyAccessSubmission", () => {
  it("submits normalized email to Brevo DOI endpoint on valid request (201)", async () => {
    let capturedUrl: string | undefined;
    let capturedInit: RequestInit | undefined;

    const mockFetch: typeof fetch = async (input, init) => {
      capturedUrl = String(input);
      capturedInit = init;
      return new Response(JSON.stringify({}), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    };

    const result = await handleEarlyAccessSubmission({
      body: { email: "  Founder@InterviewKGB.com  ", website: "" },
      env: VALID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(result.status, 201);
    assert.deepEqual(result.body, {
      ok: true,
      message: CONFIRMATION_SUCCESS_MESSAGE,
    });

    assert.equal(capturedUrl, BREVO_DOI_ENDPOINT);
    assert.equal(capturedInit?.method, "POST");
    assert.deepEqual(capturedInit?.headers, {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": "xkeysib-test-secret-key",
    });
    assert.deepEqual(JSON.parse(String(capturedInit?.body)), {
      email: "founder@interviewkgb.com",
      includeListIds: [3],
      redirectionUrl: "https://interviewkgb.com/confirmation-success",
      templateId: 42,
    });
  });

  it("handles Brevo 204 No Content as a successful DOI initiation", async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(null, { status: 204 });

    const result = await handleEarlyAccessSubmission({
      body: { email: "candidate@example.com" },
      env: VALID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(result.status, 201);
    assert.deepEqual(result.body, {
      ok: true,
      message: CONFIRMATION_SUCCESS_MESSAGE,
    });
  });

  it("rejects invalid email addresses without calling Brevo", async () => {
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response(null, { status: 201 });
    };

    for (const invalidEmail of ["", "   ", "bad@", "@bad.com", "a@b", 123, null]) {
      const result = await handleEarlyAccessSubmission({
        body: { email: invalidEmail },
        env: VALID_ENV,
        fetchImpl: mockFetch,
      });

      assert.equal(result.status, 400);
      assert.ok("error" in result.body);
    }

    assert.equal(called, false);
  });

  it("rejects unexpected or malformed request bodies without calling Brevo", async () => {
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response(null, { status: 201 });
    };

    for (const badBody of [null, undefined, [], "email@example.com", 42, true]) {
      const result = await handleEarlyAccessSubmission({
        body: badBody,
        env: VALID_ENV,
        fetchImpl: mockFetch,
      });

      assert.equal(result.status, 400);
      assert.deepEqual(result.body, { error: "Invalid request body." });
    }

    assert.equal(called, false);
  });

  it("silently drops honeypot submissions without calling Brevo", async () => {
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response(null, { status: 201 });
    };

    const result = await handleEarlyAccessSubmission({
      body: { email: "bot@spam.example", website: "https://spam.example" },
      env: VALID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(result.status, 200);
    assert.deepEqual(result.body, {
      ok: true,
      message: CONFIRMATION_SUCCESS_MESSAGE,
    });
    assert.equal(called, false);
  });

  it("fails safely when environment configuration is missing without leaking secrets", async () => {
    const logged: Array<{ message: string; meta?: Record<string, unknown> }> = [];
    let called = false;
    const mockFetch: typeof fetch = async () => {
      called = true;
      return new Response(null, { status: 201 });
    };

    const result = await handleEarlyAccessSubmission({
      body: { email: "user@example.com" },
      env: { BREVO_WISHLIST_LIST_ID: "3" },
      fetchImpl: mockFetch,
      logError: (message, meta) => logged.push({ message, meta }),
    });

    assert.equal(result.status, 503);
    assert.deepEqual(result.body, {
      error: "Signup is temporarily unavailable. Please try again later.",
    });
    assert.equal(called, false);
    assert.equal(logged.length, 1);
    assert.deepEqual(logged[0]?.meta?.invalidVars, [
      "BREVO_API_KEY",
      "BREVO_DOI_TEMPLATE_ID",
      "BREVO_SUCCESS_URL",
    ]);
    assert.equal(JSON.stringify(logged).includes("user@example.com"), false);
  });

  it("handles repeated/existing contacts (duplicate_parameter) with 409 without raw Brevo details", async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          code: "duplicate_parameter",
          message:
            "Unable to create contact, email is already associated with another Contact",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );

    const result = await handleEarlyAccessSubmission({
      body: { email: "existing@example.com" },
      env: VALID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(result.status, 409);
    assert.ok("error" in result.body);
    assert.equal(result.body.error.includes("duplicate_parameter"), false);
    assert.equal(result.body.error.includes("already associated"), false);
  });

  it("handles Brevo API errors (401, 429, 500) safely and never logs PII or API keys", async () => {
    const cases: Array<{ brevoStatus: number; brevoCode: string; expectedStatus: number }> = [
      { brevoStatus: 401, brevoCode: "unauthorized", expectedStatus: 503 },
      { brevoStatus: 429, brevoCode: "too_many_requests", expectedStatus: 429 },
      { brevoStatus: 500, brevoCode: "internal_error", expectedStatus: 502 },
    ];

    for (const testCase of cases) {
      const logged: Array<{ message: string; meta?: Record<string, unknown> }> = [];
      const mockFetch: typeof fetch = async () =>
        new Response(
          JSON.stringify({
            code: testCase.brevoCode,
            message: "Internal secret upstream detail xkeysib-test-secret-key",
          }),
          { status: testCase.brevoStatus, headers: { "Content-Type": "application/json" } }
        );

      const result = await handleEarlyAccessSubmission({
        body: { email: "private-user@example.com" },
        env: VALID_ENV,
        fetchImpl: mockFetch,
        logError: (message, meta) => logged.push({ message, meta }),
      });

      assert.equal(result.status, testCase.expectedStatus);
      assert.ok("error" in result.body);
      assert.equal(result.body.error.includes("xkeysib"), false);
      assert.equal(result.body.error.includes("Internal secret"), false);
      assert.equal(JSON.stringify(logged).includes("private-user@example.com"), false);
      assert.equal(JSON.stringify(logged).includes("xkeysib"), false);
    }
  });

  it("handles request timeouts safely with 504", async () => {
    const logged: Array<{ message: string; meta?: Record<string, unknown> }> = [];
    const mockFetch: typeof fetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const abortError = new Error("The operation was aborted.");
          abortError.name = "AbortError";
          reject(abortError);
        });
      });

    const result = await handleEarlyAccessSubmission({
      body: { email: "slow@example.com" },
      env: VALID_ENV,
      fetchImpl: mockFetch,
      timeoutMs: 15,
      logError: (message, meta) => logged.push({ message, meta }),
    });

    assert.equal(result.status, 504);
    assert.ok("error" in result.body);
    assert.equal(logged[0]?.meta?.reason, "timeout");
    assert.equal(JSON.stringify(logged).includes("slow@example.com"), false);
  });
});
