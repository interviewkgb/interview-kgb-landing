import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import {
  BREVO_SMTP_TEMPLATES_BASE_URL,
  DEFAULT_TEMPLATE_FILE,
  DEFAULT_TEMPLATE_NAME,
  DEFAULT_TEMPLATE_SUBJECT,
  DEFAULT_TEMPLATE_TAG,
  REQUIRED_DOI_PLACEHOLDER,
  parseTemplateSyncConfig,
  syncBrevoDoiTemplate,
  validateTemplateHtml,
} from "./brevo-template-sync.ts";

const BASE_ENV: Record<string, string | undefined> = {
  BREVO_API_KEY: "xkeysib-test-template-secret",
  BREVO_SENDER_EMAIL: "hello@interviewkgb.com",
  BREVO_SENDER_NAME: "InterviewKGB",
};

const VALID_HTML =
  '<html><body><h1>Confirm your email address.</h1><a href="{{ params.DOIurl }}">CONFIRM MY EMAIL</a></body></html>';

describe("local DOI email template file", () => {
  it("exists, uses {{ params.DOIurl }}, and includes all required InterviewKGB copy", () => {
    const html = readFileSync(resolve(process.cwd(), DEFAULT_TEMPLATE_FILE), "utf8");

    assert.deepEqual(validateTemplateHtml(html), { ok: true });
    assert.equal(html.includes('href="{{ params.DOIurl }}"'), true);
    assert.equal(html.includes("{{ doubleoptin }}"), false);
    assert.equal(html.includes("Confirm your email address."), true);
    assert.equal(
      html.includes("You requested early access to InterviewKGB."),
      true
    );
    assert.equal(html.includes("CONFIRM MY EMAIL"), true);
    assert.equal(
      html.includes("If you didn't request access, you can safely ignore this"),
      true
    );
  });
});

describe("template HTML and sync configuration validation", () => {
  it("rejects empty HTML, missing DOIurl, and disallowed {{ doubleoptin }}", () => {
    assert.equal(validateTemplateHtml("").ok, false);
    assert.equal(
      validateTemplateHtml("<html><body><a href='https://example.com'>Confirm</a></body></html>").ok,
      false
    );
    const wrongPlaceholder = validateTemplateHtml(
      '<html><body><a href="{{ doubleoptin }}">Confirm</a></body></html>'
    );
    assert.equal(wrongPlaceholder.ok, false);
    if (!wrongPlaceholder.ok) {
      assert.equal(wrongPlaceholder.message.includes(REQUIRED_DOI_PLACEHOLDER), true);
    }
  });

  it("validates required sender/API key vars and optional positive-integer template ID", () => {
    const createConfig = parseTemplateSyncConfig(BASE_ENV);
    assert.equal(createConfig.ok, true);
    if (createConfig.ok) {
      assert.equal(createConfig.config.templateId, null);
    }

    const updateConfig = parseTemplateSyncConfig({
      ...BASE_ENV,
      BREVO_DOI_TEMPLATE_ID: "77",
    });
    assert.equal(updateConfig.ok, true);
    if (updateConfig.ok) {
      assert.equal(updateConfig.config.templateId, 77);
    }

    const invalid = parseTemplateSyncConfig({
      BREVO_API_KEY: "",
      BREVO_SENDER_EMAIL: "not-an-email",
      BREVO_SENDER_NAME: "   ",
      BREVO_DOI_TEMPLATE_ID: "0",
    });
    assert.equal(invalid.ok, false);
    if (!invalid.ok) {
      assert.deepEqual(invalid.invalidVars, [
        "BREVO_API_KEY",
        "BREVO_SENDER_EMAIL",
        "BREVO_SENDER_NAME",
        "BREVO_DOI_TEMPLATE_ID",
      ]);
    }
  });
});

describe("syncBrevoDoiTemplate (mocked Brevo API)", () => {
  it("creates template via POST and verifies isActive + doiTemplate via GET when ID is absent", async () => {
    const calls: Array<{ url: string; method?: string; init?: RequestInit }> = [];

    const mockFetch: typeof fetch = async (input, init) => {
      calls.push({ url: String(input), method: init?.method, init });
      if (init?.method === "POST") {
        return new Response(JSON.stringify({ id: 128 }), {
          status: 201,
          headers: { "Content-Type": "application/json" },
        });
      }
      return new Response(
        JSON.stringify({ id: 128, isActive: true, doiTemplate: true }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const result = await syncBrevoDoiTemplate({
      env: BASE_ENV,
      htmlContent: VALID_HTML,
      fetchImpl: mockFetch,
    });

    assert.deepEqual(result, {
      ok: true,
      action: "created",
      templateId: 128,
      isActive: true,
      doiTemplate: true,
    });

    assert.equal(calls.length, 2);
    assert.equal(calls[0]?.url, BREVO_SMTP_TEMPLATES_BASE_URL);
    assert.equal(calls[0]?.method, "POST");
    assert.deepEqual(calls[0]?.init?.headers, {
      "Content-Type": "application/json",
      Accept: "application/json",
      "api-key": "xkeysib-test-template-secret",
    });
    assert.deepEqual(JSON.parse(String(calls[0]?.init?.body)), {
      templateName: DEFAULT_TEMPLATE_NAME,
      subject: DEFAULT_TEMPLATE_SUBJECT,
      sender: {
        name: "InterviewKGB",
        email: "hello@interviewkgb.com",
      },
      htmlContent: VALID_HTML,
      isActive: true,
      tag: DEFAULT_TEMPLATE_TAG,
    });

    assert.equal(calls[1]?.url, `${BREVO_SMTP_TEMPLATES_BASE_URL}/128`);
    assert.equal(calls[1]?.method, "GET");
  });

  it("updates existing template via PUT and verifies via GET when BREVO_DOI_TEMPLATE_ID is set", async () => {
    const calls: Array<{ url: string; method?: string }> = [];

    const mockFetch: typeof fetch = async (input, init) => {
      calls.push({ url: String(input), method: init?.method });
      if (init?.method === "PUT") {
        return new Response(null, { status: 204 });
      }
      return new Response(
        JSON.stringify({ id: 42, isActive: true, doiTemplate: true }),
        { status: 200, headers: { "Content-Type": "application/json" } }
      );
    };

    const result = await syncBrevoDoiTemplate({
      env: { ...BASE_ENV, BREVO_DOI_TEMPLATE_ID: "42" },
      htmlContent: VALID_HTML,
      fetchImpl: mockFetch,
    });

    assert.deepEqual(result, {
      ok: true,
      action: "updated",
      templateId: 42,
      isActive: true,
      doiTemplate: true,
    });
    assert.deepEqual(calls, [
      { url: `${BREVO_SMTP_TEMPLATES_BASE_URL}/42`, method: "PUT" },
      { url: `${BREVO_SMTP_TEMPLATES_BASE_URL}/42`, method: "GET" },
    ]);
  });

  it("fails synchronization clearly if Brevo reports doiTemplate !== true or isActive !== true", async () => {
    for (const flags of [
      { isActive: true, doiTemplate: false },
      { isActive: false, doiTemplate: true },
      { isActive: false, doiTemplate: false },
    ]) {
      const mockFetch: typeof fetch = async (_input, init) => {
        if (init?.method === "PUT") {
          return new Response(null, { status: 204 });
        }
        return new Response(JSON.stringify({ id: 55, ...flags }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      };

      const result = await syncBrevoDoiTemplate({
        env: { ...BASE_ENV, BREVO_DOI_TEMPLATE_ID: "55" },
        htmlContent: VALID_HTML,
        fetchImpl: mockFetch,
      });

      assert.equal(result.ok, false);
      if (!result.ok) {
        assert.equal(result.templateId, 55);
        assert.equal(result.error.includes("failed DOI verification"), true);
        if (!flags.doiTemplate) {
          assert.equal(result.error.includes("doiTemplate=false"), true);
        }
        if (!flags.isActive) {
          assert.equal(result.error.includes("isActive=false"), true);
        }
      }
    }
  });

  it("handles Brevo API errors cleanly and never leaks BREVO_API_KEY", async () => {
    const mockFetch: typeof fetch = async () =>
      new Response(
        JSON.stringify({
          code: "unauthorized",
          message: "Rejected key xkeysib-test-template-secret",
        }),
        { status: 401, headers: { "Content-Type": "application/json" } }
      );

    const result = await syncBrevoDoiTemplate({
      env: BASE_ENV,
      htmlContent: VALID_HTML,
      fetchImpl: mockFetch,
    });

    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.status, 401);
      assert.equal(result.code, "unauthorized");
      assert.equal(result.error.includes("xkeysib-test-template-secret"), false);
      assert.equal(result.error.includes("[REDACTED]"), true);
    }
  });

  it("fails cleanly on request timeout without leaking secrets", async () => {
    const mockFetch: typeof fetch = (_input, init) =>
      new Promise((_resolve, reject) => {
        init?.signal?.addEventListener("abort", () => {
          const err = new Error("Aborted");
          err.name = "AbortError";
          reject(err);
        });
      });

    const result = await syncBrevoDoiTemplate({
      env: BASE_ENV,
      htmlContent: VALID_HTML,
      fetchImpl: mockFetch,
      timeoutMs: 15,
    });

    assert.equal(result.ok, false);
    if (!result.ok) {
      assert.equal(result.error.includes("Timed out"), true);
      assert.equal(result.error.includes("xkeysib"), false);
    }
  });
});
