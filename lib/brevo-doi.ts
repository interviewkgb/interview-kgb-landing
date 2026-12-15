/**
 * Brevo Double Opt-In (DOI) integration for InterviewKGB early-access signups.
 *
 * Official endpoint:
 *   POST https://api.brevo.com/v3/contacts/doubleOptinConfirmation
 *
 * Authentication:
 *   `api-key` header (server-side secret, never exposed to client bundles).
 *
 * Note on rate limiting:
 *   This repository does not currently include a durable backing store (such as
 *   Upstash Redis or Vercel Firewall rate-limit rules). Do not add an
 *   in-memory-only Map/LRU limiter here and treat it as production-ready on
 *   serverless deployments; configure durable rate limiting at the edge
 *   (e.g. Vercel Firewall WAF rate limiting) or with a shared Redis store.
 */

export const BREVO_DOI_ENDPOINT =
  "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

export const DEFAULT_BREVO_TIMEOUT_MS = 8_000;

export const CONFIRMATION_SUCCESS_MESSAGE =
  "Check your inbox for a confirmation email. You must confirm your email address before joining the InterviewKGB Founding Beta Wishlist.";

const INVALID_EMAIL_MESSAGE = "Please enter a valid email address.";
const INVALID_BODY_MESSAGE = "Invalid request body.";
const DUPLICATE_CONTACT_MESSAGE =
  "This email address is already registered or awaiting confirmation. Please check your inbox.";
const RATE_LIMITED_MESSAGE =
  "Too many requests. Please wait a moment and try again.";
const SERVICE_UNAVAILABLE_MESSAGE =
  "Signup is temporarily unavailable. Please try again later.";
const UPSTREAM_ERROR_MESSAGE =
  "Unable to process your signup right now. Please try again shortly.";

export interface BrevoDoiConfig {
  apiKey: string;
  wishlistListId: number;
  doiTemplateId: number;
  successUrl: string;
}

export type BrevoConfigResult =
  | { ok: true; config: BrevoDoiConfig }
  | { ok: false; invalidVars: string[] };

export type EarlyAccessResponse =
  | { status: number; body: { ok: true; message: string } }
  | { status: number; body: { error: string } };

export interface EarlyAccessSubmissionOptions {
  body: unknown;
  env?: Record<string, string | undefined>;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  logError?: (message: string, meta?: Record<string, unknown>) => void;
}

export function normalizeEmail(value: string): string {
  return value.trim().toLowerCase();
}

export function isValidEmail(value: string): boolean {
  const normalized = normalizeEmail(value);
  if (normalized.length === 0 || normalized.length > 254) return false;

  const atIndex = normalized.indexOf("@");
  if (atIndex <= 0 || atIndex !== normalized.lastIndexOf("@")) return false;

  const localPart = normalized.slice(0, atIndex);
  const domainPart = normalized.slice(atIndex + 1);
  if (localPart.length > 64 || domainPart.length < 3) return false;

  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalized);
}

export function parsePositiveInteger(raw: string | undefined): number | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!/^[1-9]\d*$/.test(trimmed)) return null;

  const parsed = Number(trimmed);
  return Number.isSafeInteger(parsed) && parsed > 0 ? parsed : null;
}

function parseHttpUrl(raw: string | undefined): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url.toString();
  } catch {
    return null;
  }
}

export function parseBrevoConfig(
  env: Record<string, string | undefined>
): BrevoConfigResult {
  const invalidVars: string[] = [];

  const apiKey = typeof env.BREVO_API_KEY === "string" ? env.BREVO_API_KEY.trim() : "";
  if (!apiKey) invalidVars.push("BREVO_API_KEY");

  const wishlistListId = parsePositiveInteger(env.BREVO_WISHLIST_LIST_ID);
  if (wishlistListId === null) invalidVars.push("BREVO_WISHLIST_LIST_ID");

  const doiTemplateId = parsePositiveInteger(env.BREVO_DOI_TEMPLATE_ID);
  if (doiTemplateId === null) invalidVars.push("BREVO_DOI_TEMPLATE_ID");

  const successUrl = parseHttpUrl(env.BREVO_SUCCESS_URL);
  if (successUrl === null) invalidVars.push("BREVO_SUCCESS_URL");

  if (
    invalidVars.length > 0 ||
    wishlistListId === null ||
    doiTemplateId === null ||
    successUrl === null
  ) {
    return { ok: false, invalidVars };
  }

  return {
    ok: true,
    config: {
      apiKey,
      wishlistListId,
      doiTemplateId,
      successUrl,
    },
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readBrevoErrorCode(response: Response): Promise<string | null> {
  try {
    const data = (await response.json()) as unknown;
    if (isPlainRecord(data) && typeof data.code === "string") {
      return data.code;
    }
  } catch {
    // Non-JSON or empty response body
  }
  return null;
}

export async function handleEarlyAccessSubmission({
  body,
  env = process.env,
  fetchImpl = fetch,
  timeoutMs = DEFAULT_BREVO_TIMEOUT_MS,
  logError = (message, meta) => console.error(message, meta ?? ""),
}: EarlyAccessSubmissionOptions): Promise<EarlyAccessResponse> {
  if (!isPlainRecord(body)) {
    return { status: 400, body: { error: INVALID_BODY_MESSAGE } };
  }

  // Honeypot anti-bot check: silently accept without calling Brevo or logging PII.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return {
      status: 200,
      body: { ok: true, message: CONFIRMATION_SUCCESS_MESSAGE },
    };
  }

  if (typeof body.email !== "string") {
    return { status: 400, body: { error: INVALID_EMAIL_MESSAGE } };
  }

  const normalizedEmail = normalizeEmail(body.email);
  if (!isValidEmail(normalizedEmail)) {
    return { status: 400, body: { error: INVALID_EMAIL_MESSAGE } };
  }

  const configResult = parseBrevoConfig(env);
  if (!configResult.ok) {
    logError("[early-access] Missing or invalid Brevo environment configuration", {
      invalidVars: configResult.invalidVars,
    });
    return { status: 503, body: { error: SERVICE_UNAVAILABLE_MESSAGE } };
  }

  const { config } = configResult;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  let response: Response;
  try {
    response = await fetchImpl(BREVO_DOI_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        "api-key": config.apiKey,
      },
      body: JSON.stringify({
        email: normalizedEmail,
        includeListIds: [config.wishlistListId],
        redirectionUrl: config.successUrl,
        templateId: config.doiTemplateId,
      }),
      signal: controller.signal,
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "AbortError" || error.name === "TimeoutError");
    logError("[early-access] Brevo DOI request failed", {
      reason: isTimeout ? "timeout" : "network_error",
    });
    return {
      status: isTimeout ? 504 : 502,
      body: { error: UPSTREAM_ERROR_MESSAGE },
    };
  } finally {
    clearTimeout(timer);
  }

  if (response.status === 201 || response.status === 204 || response.ok) {
    return {
      status: 201,
      body: { ok: true, message: CONFIRMATION_SUCCESS_MESSAGE },
    };
  }

  const brevoCode = await readBrevoErrorCode(response);

  if (response.status === 400 && brevoCode === "duplicate_parameter") {
    return { status: 409, body: { error: DUPLICATE_CONTACT_MESSAGE } };
  }

  if (response.status === 401 || response.status === 403) {
    logError("[early-access] Brevo authentication or permission error", {
      status: response.status,
      code: brevoCode,
    });
    return { status: 503, body: { error: SERVICE_UNAVAILABLE_MESSAGE } };
  }

  if (response.status === 429) {
    logError("[early-access] Brevo rate limit reached", {
      status: response.status,
      code: brevoCode,
    });
    return { status: 429, body: { error: RATE_LIMITED_MESSAGE } };
  }

  logError("[early-access] Brevo DOI request returned an error", {
    status: response.status,
    code: brevoCode,
  });
  return { status: 502, body: { error: UPSTREAM_ERROR_MESSAGE } };
}
