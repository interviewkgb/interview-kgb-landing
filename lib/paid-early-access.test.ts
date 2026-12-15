import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  BREVO_DOI_ENDPOINT,
  DUPLICATE_CONTACT_MESSAGE,
  UNSUBSCRIBED_CONTACT_MESSAGE,
} from "./brevo-doi.ts";
import {
  FREE_BETA_STILL_OPEN_MESSAGE,
  PAID_ALREADY_CONFIRMED_MESSAGE,
  PAID_ALREADY_FREE_BETA_MESSAGE,
  PAID_CONFIRMATION_SUCCESS_MESSAGE,
  handlePaidEarlyAccessSubmission,
  parsePaidEarlyAccessConfig,
} from "./paid-early-access.ts";

const VALID_PAID_ENV: Record<string, string | undefined> = {
  BREVO_API_KEY: "xkeysib-test-paid-secret",
  BREVO_WISHLIST_LIST_ID: "3",
  BREVO_PAID_EARLY_ACCESS_LIST_ID: "4",
  BREVO_DOI_TEMPLATE_ID: "5",
  BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID: "12",
  BREVO_SUCCESS_URL: "https://interviewkgb.com/confirmation-success",
};

function makeListContactsResponse(activeCount: number, listId = 3): Response {
  const contacts = Array.from({ length: activeCount }, (_, idx) => ({
    id: idx + 1,
    email: `free${idx + 1}@example.com`,
    emailBlacklisted: false,
    listIds: [listId],
    listUnsubscribed: [],
  }));
  return new Response(
    JSON.stringify({ count: contacts.length, contacts }),
    { status: 200, headers: { "Content-Type": "application/json" } }
  );
}

function makeNotFoundLookup(): Response {
  return new Response(
    JSON.stringify({ code: "document_not_found", message: "Contact not found" }),
    { status: 404, headers: { "Content-Type": "application/json" } }
  );
}

function isListContactsUrl(url: string): boolean {
  return url.includes("/v3/contacts/lists/") && url.includes("/contacts");
}

describe("parsePaidEarlyAccessConfig", () => {
  it("parses valid config and derives /paid-early-access-confirmation-success URL automatically", () => {
    const result = parsePaidEarlyAccessConfig(VALID_PAID_ENV);
    assert.deepEqual(result, {
      ok: true,
      config: {
        apiKey: "xkeysib-test-paid-secret",
        freeListId: 3,
        paidListId: 4,
        paidDoiTemplateId: 12,
        paidSuccessUrl:
          "https://interviewkgb.com/paid-early-access-confirmation-success",
      },
    });
  });

  it("rejects configuration if paid list ID matches free list ID or template IDs collide", () => {
    const sameList = parsePaidEarlyAccessConfig({
      ...VALID_PAID_ENV,
      BREVO_PAID_EARLY_ACCESS_LIST_ID: "3",
    });
    assert.equal(sameList.ok, false);
    if (!sameList.ok) {
      assert.equal(sameList.reason, "paid_list_matches_free_list");
    }

    const sameTemplate = parsePaidEarlyAccessConfig({
      ...VALID_PAID_ENV,
      BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID: "5",
    });
    assert.equal(sameTemplate.ok, false);
    if (!sameTemplate.ok) {
      assert.equal(sameTemplate.reason, "paid_template_matches_free_template");
    }
  });
});

describe("handlePaidEarlyAccessSubmission", () => {
  it("rejects Paid Early Access signup with 409 when Free Founding Beta still has spots", async () => {
    let doiCalled = false;
    const mockFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (isListContactsUrl(url)) {
        return makeListContactsResponse(48);
      }
      doiCalled = true;
      return new Response(null, { status: 201 });
    };

    const result = await handlePaidEarlyAccessSubmission({
      body: { email: "lead@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(doiCalled, false);
    assert.equal(result.status, 409);
    assert.deepEqual(result.body, {
      error: FREE_BETA_STILL_OPEN_MESSAGE,
      freeBetaAvailable: true,
      remainingSpots: 2,
    });
  });

  it("adds Paid Early Access lead exclusively to list 4 using paid template and paid confirmation URL when Free Beta is full", async () => {
    const calls: Array<{ url: string; method?: string; init?: RequestInit }> = [];

    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input);
      calls.push({ url, method: init?.method, init });
      if (isListContactsUrl(url)) {
        return makeListContactsResponse(50);
      }
      if (init?.method === "GET") {
        return makeNotFoundLookup();
      }
      return new Response(JSON.stringify({}), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      });
    };

    const result = await handlePaidEarlyAccessSubmission({
      body: { email: "  Paid.Lead@Company.IO  ", website: "" },
      env: VALID_PAID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(result.status, 201);
    assert.deepEqual(result.body, {
      ok: true,
      state: "confirmation_sent",
      message: PAID_CONFIRMATION_SUCCESS_MESSAGE,
      email: "paid.lead@company.io",
    });

    const doiCall = calls.find((c) => c.url === BREVO_DOI_ENDPOINT);
    assert.ok(doiCall);
    assert.deepEqual(JSON.parse(String(doiCall?.init?.body)), {
      email: "paid.lead@company.io",
      includeListIds: [4],
      redirectionUrl:
        "https://interviewkgb.com/paid-early-access-confirmation-success",
      templateId: 12,
    });
  });

  it("handles already-confirmed Paid Early Access contact without resending DOI", async () => {
    let doiCalled = false;
    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input);
      if (isListContactsUrl(url)) return makeListContactsResponse(50);
      if (init?.method === "GET") {
        return new Response(
          JSON.stringify({
            email: "paid-confirmed@example.com",
            emailBlacklisted: false,
            listIds: [4],
            listUnsubscribed: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      doiCalled = true;
      return new Response(null, { status: 201 });
    };

    const result = await handlePaidEarlyAccessSubmission({
      body: { email: "paid-confirmed@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(doiCalled, false);
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, {
      ok: true,
      state: "already_confirmed",
      message: PAID_ALREADY_CONFIRMED_MESSAGE,
      email: "paid-confirmed@example.com",
    });
  });

  it("preserves existing Free Founding Beta member untouched when submitting Paid Early Access form", async () => {
    let doiCalled = false;
    const mockFetch: typeof fetch = async (input, init) => {
      const url = String(input);
      if (isListContactsUrl(url)) return makeListContactsResponse(50);
      if (init?.method === "GET") {
        return new Response(
          JSON.stringify({
            email: "free-member@example.com",
            emailBlacklisted: false,
            listIds: [3],
            listUnsubscribed: [],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      doiCalled = true;
      return new Response(null, { status: 201 });
    };

    const result = await handlePaidEarlyAccessSubmission({
      body: { email: "free-member@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: mockFetch,
    });

    assert.equal(doiCalled, false);
    assert.equal(result.status, 200);
    assert.deepEqual(result.body, {
      ok: true,
      state: "already_free_beta",
      message: PAID_ALREADY_FREE_BETA_MESSAGE,
      email: "free-member@example.com",
    });
  });

  it("blocks unsubscribed contacts and handles honeypot, duplicate_parameter, and Brevo errors safely", async () => {
    // Honeypot
    let honeypotCalled = false;
    const hp = await handlePaidEarlyAccessSubmission({
      body: { email: "bot@spam.test", website: "https://bot.test" },
      env: VALID_PAID_ENV,
      fetchImpl: async () => {
        honeypotCalled = true;
        return new Response(null, { status: 201 });
      },
    });
    assert.equal(honeypotCalled, false);
    assert.equal(hp.status, 200);

    // Unsubscribed
    const unsub = await handlePaidEarlyAccessSubmission({
      body: { email: "unsub@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: async (input) => {
        if (isListContactsUrl(String(input))) return makeListContactsResponse(50);
        return new Response(
          JSON.stringify({
            emailBlacklisted: false,
            listIds: [],
            listUnsubscribed: [4],
          }),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      },
    });
    assert.equal(unsub.status, 409);
    assert.deepEqual(unsub.body, { error: UNSUBSCRIBED_CONTACT_MESSAGE });

    // duplicate_parameter
    const dup = await handlePaidEarlyAccessSubmission({
      body: { email: "dup@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: async (input, init) => {
        if (isListContactsUrl(String(input))) return makeListContactsResponse(50);
        if (init?.method === "GET") return makeNotFoundLookup();
        return new Response(
          JSON.stringify({ code: "duplicate_parameter", message: "Duplicate" }),
          { status: 400, headers: { "Content-Type": "application/json" } }
        );
      },
    });
    assert.equal(dup.status, 409);
    assert.deepEqual(dup.body, { error: DUPLICATE_CONTACT_MESSAGE });

    // Upstream 500 never exposes API key or PII
    const logs: Array<unknown> = [];
    const err = await handlePaidEarlyAccessSubmission({
      body: { email: "secret-user@example.com" },
      env: VALID_PAID_ENV,
      fetchImpl: async (input, init) => {
        if (isListContactsUrl(String(input))) return makeListContactsResponse(50);
        if (init?.method === "GET") return makeNotFoundLookup();
        return new Response(
          JSON.stringify({
            code: "internal_error",
            message: "Leaked xkeysib-test-paid-secret",
          }),
          { status: 500, headers: { "Content-Type": "application/json" } }
        );
      },
      logError: (m, meta) => logs.push({ m, meta }),
    });
    assert.equal(err.status, 502);
    assert.equal(JSON.stringify(err).includes("xkeysib"), false);
    assert.equal(JSON.stringify(logs).includes("secret-user@example.com"), false);
    assert.equal(JSON.stringify(logs).includes("xkeysib"), false);
  });
});
