/**
 * Brevo Double Opt-In (DOI) integration for InterviewKGB Paid Early Access
 * interest signups (exclusively Brevo list ID 4).
 *
 * Isolation guarantees:
 *   1. Independently verifies Free Founding Beta (list ID 3) is SOLD OUT on the
 *      server before accepting Paid Early Access registrations.
 *   2. Rejects configuration if `BREVO_PAID_EARLY_ACCESS_LIST_ID` matches
 *      `BREVO_WISHLIST_LIST_ID` or if `BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID`
 *      matches `BREVO_DOI_TEMPLATE_ID`.
 *   3. Always passes `includeListIds: [paidListId]` only — never adds paid
 *      leads to list ID 3 and never moves/removes existing contacts.
 *   4. Uses a dedicated DOI confirmation template and redirect page
 *      (`/paid-early-access-confirmation-success`).
 */
import {
  BREVO_CONTACTS_BASE_URL,
  BREVO_DOI_ENDPOINT,
  DEFAULT_BREVO_TIMEOUT_MS,
  DUPLICATE_CONTACT_MESSAGE,
  UNSUBSCRIBED_CONTACT_MESSAGE,
  isValidEmail,
  normalizeEmail,
  parsePositiveInteger,
} from "./brevo-doi.ts";
import { FOUNDING_BETA_CAPACITY, fetchBetaSpots } from "./brevo-spots.ts";

export const PAID_CONFIRMATION_PATH = "/paid-early-access-confirmation-success";

export const PAID_CONFIRMATION_SUCCESS_MESSAGE =
  "Check your inbox for a Paid Early Access confirmation email. Confirm your email address to join the InterviewKGB Paid Early Access interest list.";

export const PAID_ALREADY_CONFIRMED_MESSAGE =
  "This email address is already confirmed on the InterviewKGB Paid Early Access interest list. No new confirmation email was sent.";

export const PAID_ALREADY_FREE_BETA_MESSAGE =
  "This email address is already confirmed on the Free Founding Beta Wishlist. You already have free beta access—no Paid Early Access signup is needed.";

export const FREE_BETA_STILL_OPEN_MESSAGE =
  "Free Founding Beta spots are still available. Please join the Free Founding Beta Wishlist instead.";

const INVALID_EMAIL_MESSAGE = "Please enter a valid email address.";
const INVALID_BODY_MESSAGE = "Invalid request body.";
const RATE_LIMITED_MESSAGE =
  "Too many requests. Please wait a moment and try again.";
const SERVICE_UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable. Please try again later.";
const UPSTREAM_ERROR_MESSAGE =
  "Unable to process your signup right now. Please try again shortly.";

export interface PaidEarlyAccessConfig {
  apiKey: string;
  freeListId: number;
  paidListId: number;
  paidDoiTemplateId: number;
  paidSuccessUrl: string;
}

export type PaidConfigResult =
  | { ok: true; config: PaidEarlyAccessConfig }
  | { ok: false; invalidVars: string[]; reason?: string };

export type PaidEarlyAccessSuccessState =
  | "confirmation_sent"
  | "already_confirmed"
  | "already_free_beta";

export type PaidEarlyAccessResponse =
  | {
      status: number;
      body: {
        ok: true;
        state: PaidEarlyAccessSuccessState;
        message: string;
        email?: string;
      };
    }
  | {
      status: number;
      body: {
        error: string;
        freeBetaAvailable?: boolean;
        remainingSpots?: number;
      };
    };

export interface PaidEarlyAccessSubmissionOptions {
  body: unknown;
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  capacity?: number;
  logError?: (message: string, meta?: Record<string, unknown>) => void;
}

interface BrevoContactState {
  emailBlacklisted: boolean;
  listIds: number[];
  listUnsubscribed: number[];
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseHttpUrl(raw: string | undefined): URL | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return null;
    return parsed;
  } catch {
    return null;
  }
}

function resolvePaidSuccessUrl(
  env: Record<string, string | undefined>
): string | null {
  const explicit = parseHttpUrl(env.BREVO_PAID_EARLY_ACCESS_SUCCESS_URL);
  if (explicit) return explicit.toString();

  const freeUrl = parseHttpUrl(env.BREVO_SUCCESS_URL);
  if (!freeUrl) return null;

  return new URL(PAID_CONFIRMATION_PATH, freeUrl.origin).toString();
}

export function parsePaidEarlyAccessConfig(
  env: Record<string, string | undefined>
): PaidConfigResult {
  const invalidVars: string[] = [];

  const apiKey =
    typeof env.BREVO_API_KEY === "string" ? env.BREVO_API_KEY.trim() : "";
  if (!apiKey) invalidVars.push("BREVO_API_KEY");

  const freeListId = parsePositiveInteger(env.BREVO_WISHLIST_LIST_ID);
  if (freeListId === null) invalidVars.push("BREVO_WISHLIST_LIST_ID");

  const paidListId = parsePositiveInteger(env.BREVO_PAID_EARLY_ACCESS_LIST_ID);
  if (paidListId === null) {
    invalidVars.push("BREVO_PAID_EARLY_ACCESS_LIST_ID");
  }

  const paidDoiTemplateId = parsePositiveInteger(
    env.BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID
  );
  if (paidDoiTemplateId === null) {
    invalidVars.push("BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID");
  }

  const paidSuccessUrl = resolvePaidSuccessUrl(env);
  if (paidSuccessUrl === null) {
    invalidVars.push(
      env.BREVO_PAID_EARLY_ACCESS_SUCCESS_URL
        ? "BREVO_PAID_EARLY_ACCESS_SUCCESS_URL"
        : "BREVO_SUCCESS_URL"
    );
  }

  if (
    invalidVars.length > 0 ||
    freeListId === null ||
    paidListId === null ||
    paidDoiTemplateId === null ||
    paidSuccessUrl === null
  ) {
    return { ok: false, invalidVars };
  }

  if (paidListId === freeListId) {
    return {
      ok: false,
      invalidVars: ["BREVO_PAID_EARLY_ACCESS_LIST_ID"],
      reason: "paid_list_matches_free_list",
    };
  }

  const freeTemplateId = parsePositiveInteger(env.BREVO_DOI_TEMPLATE_ID);
  if (freeTemplateId !== null && paidDoiTemplateId === freeTemplateId) {
    return {
      ok: false,
      invalidVars: ["BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID"],
      reason: "paid_template_matches_free_template",
    };
  }

  return {
    ok: true,
    config: {
      apiKey,
      freeListId,
      paidListId,
      paidDoiTemplateId,
      paidSuccessUrl,
    },
  };
}

async function readBrevoErrorCode(response: Response): Promise<string | null> {
  try {
    const data = (await response.json()) as unknown;
    if (isPlainRecord(data) && typeof data.code === "string") {
      return data.code;
    }
  } catch {
    // Non-JSON or empty error payload
  }
  return null;
}

function parseBrevoContactRecord(data: unknown): BrevoContactState | null {
  if (!isPlainRecord(data)) return null;

  const emailBlacklisted = data.emailBlacklisted === true;
  const listIds = Array.isArray(data.listIds)
    ? data.listIds.filter(
        (id): id is number => typeof id === "number" && Number.isInteger(id)
      )
    : [];
  const listUnsubscribed = Array.isArray(data.listUnsubscribed)
    ? data.listUnsubscribed.filter(
        (id): id is number => typeof id === "number" && Number.isInteger(id)
      )
    : [];

  return { emailBlacklisted, listIds, listUnsubscribed };
}

async function fetchWithTimeout(
  fetchImpl: typeof fetch,
  url: string,
  init: RequestInit,
  timeoutMs: number
): Promise<{ ok: true; response: Response } | { ok: false; isTimeout: boolean }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetchImpl(url, {
      ...init,
      signal: controller.signal,
    });
    return { ok: true, response };
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError");
    return { ok: false, isTimeout };
  } finally {
    clearTimeout(timer);
  }
}

function mapCommonBrevoFailure(
  status: number,
  brevoCode: string | null,
  operation: "contact_lookup" | "doi_create",
  logError: (message: string, meta?: Record<string, unknown>) => void
): PaidEarlyAccessResponse {
  if (status === 401 || status === 403) {
    logError("[paid-early-access] Brevo authentication or permission error", {
      operation,
      status,
      code: brevoCode,
    });
    return { status: 503, body: { error: SERVICE_UNAVAILABLE_MESSAGE } };
  }

  if (status === 429) {
    logError("[paid-early-access] Brevo rate limit reached", {
      operation,
      status,
      code: brevoCode,
    });
    return { status: 429, body: { error: RATE_LIMITED_MESSAGE } };
  }

  logError("[paid-early-access] Brevo request returned an unexpected error", {
    operation,
    status,
    code: brevoCode,
  });
  return { status: 502, body: { error: UPSTREAM_ERROR_MESSAGE } };
}

export async function handlePaidEarlyAccessSubmission({
  body,
  env = process.env,
  fetchImpl = fetch,
  timeoutMs = DEFAULT_BREVO_TIMEOUT_MS,
  capacity = FOUNDING_BETA_CAPACITY,
  logError = (message, meta) => console.error(message, meta ?? ""),
}: PaidEarlyAccessSubmissionOptions): Promise<PaidEarlyAccessResponse> {
  if (!isPlainRecord(body)) {
    return { status: 400, body: { error: INVALID_BODY_MESSAGE } };
  }

  // Honeypot anti-bot check: silently accept without calling Brevo or logging PII.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return {
      status: 200,
      body: {
        ok: true,
        state: "confirmation_sent",
        message: PAID_CONFIRMATION_SUCCESS_MESSAGE,
      },
    };
  }

  if (typeof body.email !== "string") {
    return { status: 400, body: { error: INVALID_EMAIL_MESSAGE } };
  }

  const normalizedEmail = normalizeEmail(body.email);
  if (!isValidEmail(normalizedEmail)) {
    return { status: 400, body: { error: INVALID_EMAIL_MESSAGE } };
  }

  const configResult = parsePaidEarlyAccessConfig(env);
  if (!configResult.ok) {
    logError(
      "[paid-early-access] Missing or invalid Paid Early Access configuration",
      {
        invalidVars: configResult.invalidVars,
        reason: configResult.reason,
      }
    );
    return { status: 503, body: { error: SERVICE_UNAVAILABLE_MESSAGE } };
  }

  const { config } = configResult;

  // Step 1: Independently verify on the server that Free Founding Beta is sold out.
  const freeSpots = await fetchBetaSpots({
    env,
    fetchImpl,
    timeoutMs,
    capacity,
    logError,
  });

  if (!freeSpots.ok) {
    return {
      status: freeSpots.reason === "timeout" ? 504 : 503,
      body: { error: SERVICE_UNAVAILABLE_MESSAGE },
    };
  }

  if (!freeSpots.data.soldOut) {
    return {
      status: 409,
      body: {
        error: FREE_BETA_STILL_OPEN_MESSAGE,
        freeBetaAvailable: true,
        remainingSpots: freeSpots.data.remainingSpots,
      },
    };
  }

  // Step 2: Inspect existing Brevo contact state while preserving list isolation.
  const lookupUrl = `${BREVO_CONTACTS_BASE_URL}/${encodeURIComponent(normalizedEmail)}?identifierType=email_id`;
  const lookupResult = await fetchWithTimeout(
    fetchImpl,
    lookupUrl,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "api-key": config.apiKey,
      },
    },
    timeoutMs
  );

  if (!lookupResult.ok) {
    logError("[paid-early-access] Brevo contact lookup failed", {
      operation: "contact_lookup",
      reason: lookupResult.isTimeout ? "timeout" : "network_error",
    });
    return {
      status: lookupResult.isTimeout ? 504 : 502,
      body: { error: UPSTREAM_ERROR_MESSAGE },
    };
  }

  const lookupResponse = lookupResult.response;
  if (lookupResponse.status === 200) {
    let contactJson: unknown;
    try {
      contactJson = await lookupResponse.json();
    } catch {
      logError("[paid-early-access] Brevo contact lookup returned invalid JSON", {
        operation: "contact_lookup",
        status: lookupResponse.status,
      });
      return { status: 502, body: { error: UPSTREAM_ERROR_MESSAGE } };
    }

    const contact = parseBrevoContactRecord(contactJson);
    if (!contact) {
      logError(
        "[paid-early-access] Brevo contact lookup returned unexpected shape",
        {
          operation: "contact_lookup",
          status: lookupResponse.status,
        }
      );
      return { status: 502, body: { error: UPSTREAM_ERROR_MESSAGE } };
    }

    const isUnsubscribed =
      contact.emailBlacklisted ||
      contact.listUnsubscribed.includes(config.paidListId);

    if (isUnsubscribed) {
      return { status: 409, body: { error: UNSUBSCRIBED_CONTACT_MESSAGE } };
    }

    if (contact.listIds.includes(config.paidListId)) {
      return {
        status: 200,
        body: {
          ok: true,
          state: "already_confirmed",
          message: PAID_ALREADY_CONFIRMED_MESSAGE,
          email: normalizedEmail,
        },
      };
    }

    if (contact.listIds.includes(config.freeListId)) {
      return {
        status: 200,
        body: {
          ok: true,
          state: "already_free_beta",
          message: PAID_ALREADY_FREE_BETA_MESSAGE,
          email: normalizedEmail,
        },
      };
    }
  } else if (lookupResponse.status !== 404) {
    const brevoCode = await readBrevoErrorCode(lookupResponse);
    return mapCommonBrevoFailure(
      lookupResponse.status,
      brevoCode,
      "contact_lookup",
      logError
    );
  }

  // Step 3: Trigger Brevo Double Opt-In exclusively for Paid Early Access list ID 4.
  const doiResult = await fetchWithTimeout(
    fetchImpl,
    BREVO_DOI_ENDPOINT,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": config.apiKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        includeListIds: [config.paidListId],
        redirectionUrl: config.paidSuccessUrl,
        templateId: config.paidDoiTemplateId,
      }),
    },
    timeoutMs
  );

  if (!doiResult.ok) {
    logError("[paid-early-access] Brevo DOI request failed", {
      operation: "doi_create",
      reason: doiResult.isTimeout ? "timeout" : "network_error",
    });
    return {
      status: doiResult.isTimeout ? 504 : 502,
      body: { error: UPSTREAM_ERROR_MESSAGE },
    };
  }

  const doiResponse = doiResult.response;

  if (doiResponse.status === 201 || doiResponse.status === 204) {
    return {
      status: 201,
      body: {
        ok: true,
        state: "confirmation_sent",
        message: PAID_CONFIRMATION_SUCCESS_MESSAGE,
        email: normalizedEmail,
      },
    };
  }

  const brevoCode = await readBrevoErrorCode(doiResponse);

  if (doiResponse.status === 400 && brevoCode === "duplicate_parameter") {
    return { status: 409, body: { error: DUPLICATE_CONTACT_MESSAGE } };
  }

  return mapCommonBrevoFailure(
    doiResponse.status,
    brevoCode,
    "doi_create",
    logError
  );
}
