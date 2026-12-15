/**
 * Brevo Double Opt-In (DOI) transactional template synchronization helper.
 *
 * Official endpoints used:
 *   - POST /v3/smtp/templates              (create when BREVO_DOI_TEMPLATE_ID is unset)
 *   - PUT  /v3/smtp/templates/{templateId} (update when BREVO_DOI_TEMPLATE_ID is set)
 *   - GET  /v3/smtp/templates/{templateId} (verify isActive === true and doiTemplate === true)
 *
 * Security:
 *   - Uses the server-side `api-key` header.
 *   - Never prints, logs, or returns `BREVO_API_KEY`.
 */
import { isValidEmail, parsePositiveInteger } from "./brevo-doi.ts";

export const BREVO_SMTP_TEMPLATES_BASE_URL =
  "https://api.brevo.com/v3/smtp/templates";

export const DEFAULT_TEMPLATE_FILE = "emails/early-access-confirmation.html";
export const DEFAULT_TEMPLATE_NAME =
  "InterviewKGB Early Access Confirmation (DOI)";
export const DEFAULT_TEMPLATE_SUBJECT =
  "Confirm your InterviewKGB beta access";
export const DEFAULT_TEMPLATE_TAG = "optin";
export const REQUIRED_DOI_PLACEHOLDER = "{{ params.DOIurl }}";
export const DISALLOWED_DOI_PLACEHOLDER = "{{ doubleoptin }}";
export const DEFAULT_SYNC_TIMEOUT_MS = 10_000;

export interface TemplateSyncConfig {
  apiKey: string;
  senderEmail: string;
  senderName: string;
  templateId: number | null;
}

export type TemplateSyncConfigResult =
  | { ok: true; config: TemplateSyncConfig }
  | { ok: false; invalidVars: string[]; message: string };

export type TemplateHtmlValidationResult =
  | { ok: true }
  | { ok: false; message: string };

export interface SyncBrevoTemplateOptions {
  env: Record<string, string | undefined>;
  htmlContent: string;
  templateName?: string;
  subject?: string;
  tag?: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}

export type SyncBrevoTemplateResult =
  | {
      ok: true;
      action: "created" | "updated";
      templateId: number;
      isActive: true;
      doiTemplate: true;
    }
  | {
      ok: false;
      templateId?: number;
      status?: number;
      code?: string | null;
      error: string;
    };

export function validateTemplateHtml(
  htmlContent: string
): TemplateHtmlValidationResult {
  const trimmed = htmlContent.trim();
  if (trimmed.length < 10) {
    return {
      ok: false,
      message: "Template HTML is empty or too short for Brevo.",
    };
  }

  if (trimmed.includes(DISALLOWED_DOI_PLACEHOLDER)) {
    return {
      ok: false,
      message: `Template HTML contains ${DISALLOWED_DOI_PLACEHOLDER}; Brevo API DOI templates must use ${REQUIRED_DOI_PLACEHOLDER} instead.`,
    };
  }

  if (!trimmed.includes(REQUIRED_DOI_PLACEHOLDER)) {
    return {
      ok: false,
      message: `Template HTML must contain the Brevo DOI placeholder ${REQUIRED_DOI_PLACEHOLDER}.`,
    };
  }

  return { ok: true };
}

export function parseTemplateSyncConfig(
  env: Record<string, string | undefined>
): TemplateSyncConfigResult {
  const invalidVars: string[] = [];

  const apiKey =
    typeof env.BREVO_API_KEY === "string" ? env.BREVO_API_KEY.trim() : "";
  if (!apiKey) invalidVars.push("BREVO_API_KEY");

  const senderEmail =
    typeof env.BREVO_SENDER_EMAIL === "string"
      ? env.BREVO_SENDER_EMAIL.trim()
      : "";
  if (!senderEmail || !isValidEmail(senderEmail)) {
    invalidVars.push("BREVO_SENDER_EMAIL");
  }

  const senderName =
    typeof env.BREVO_SENDER_NAME === "string"
      ? env.BREVO_SENDER_NAME.trim()
      : "";
  if (!senderName) invalidVars.push("BREVO_SENDER_NAME");

  const rawTemplateId =
    typeof env.BREVO_DOI_TEMPLATE_ID === "string"
      ? env.BREVO_DOI_TEMPLATE_ID.trim()
      : "";

  let templateId: number | null = null;
  if (rawTemplateId.length > 0) {
    const parsedId = parsePositiveInteger(rawTemplateId);
    if (parsedId === null) {
      invalidVars.push("BREVO_DOI_TEMPLATE_ID");
    } else {
      templateId = parsedId;
    }
  }

  if (invalidVars.length > 0) {
    return {
      ok: false,
      invalidVars,
      message: `Missing or invalid environment variables: ${invalidVars.join(", ")}.`,
    };
  }

  return {
    ok: true,
    config: {
      apiKey,
      senderEmail,
      senderName,
      templateId,
    },
  };
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

async function readSafeBrevoError(
  response: Response,
  secretToRedact: string
): Promise<{ code: string | null; summary: string }> {
  let code: string | null = null;
  let message: string | null = null;

  try {
    const data = (await response.json()) as unknown;
    if (isPlainRecord(data)) {
      if (typeof data.code === "string") code = data.code;
      if (typeof data.message === "string") message = data.message;
    }
  } catch {
    // Non-JSON or empty error payload
  }

  const sanitizedMessage = message
    ? message.split(secretToRedact).join("[REDACTED]")
    : null;

  const parts = [`HTTP ${response.status}`];
  if (code) parts.push(`code=${code}`);
  if (sanitizedMessage) parts.push(sanitizedMessage);

  return { code, summary: parts.join(" — ") };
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

export async function syncBrevoDoiTemplate({
  env,
  htmlContent,
  templateName = DEFAULT_TEMPLATE_NAME,
  subject = DEFAULT_TEMPLATE_SUBJECT,
  tag = DEFAULT_TEMPLATE_TAG,
  fetchImpl = fetch,
  timeoutMs = DEFAULT_SYNC_TIMEOUT_MS,
}: SyncBrevoTemplateOptions): Promise<SyncBrevoTemplateResult> {
  const htmlCheck = validateTemplateHtml(htmlContent);
  if (!htmlCheck.ok) {
    return { ok: false, error: htmlCheck.message };
  }

  const configResult = parseTemplateSyncConfig(env);
  if (!configResult.ok) {
    return { ok: false, error: configResult.message };
  }

  const { config } = configResult;
  const payload = {
    templateName,
    subject,
    sender: {
      name: config.senderName,
      email: config.senderEmail,
    },
    htmlContent,
    isActive: true,
    tag,
  };

  let action: "created" | "updated";
  let resolvedTemplateId: number;

  if (config.templateId === null) {
    action = "created";
    const createResult = await fetchWithTimeout(
      fetchImpl,
      BREVO_SMTP_TEMPLATES_BASE_URL,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "api-key": config.apiKey,
        },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );

    if (!createResult.ok) {
      return {
        ok: false,
        error: createResult.isTimeout
          ? "Timed out while creating the Brevo template."
          : "Network error while creating the Brevo template.",
      };
    }

    const createResponse = createResult.response;
    if (createResponse.status !== 201) {
      const err = await readSafeBrevoError(createResponse, config.apiKey);
      return {
        ok: false,
        status: createResponse.status,
        code: err.code,
        error: `Failed to create Brevo template (${err.summary}).`,
      };
    }

    let createdBody: unknown;
    try {
      createdBody = await createResponse.json();
    } catch {
      return {
        ok: false,
        status: createResponse.status,
        error: "Brevo template creation succeeded (201) but returned invalid JSON.",
      };
    }

    const rawId = isPlainRecord(createdBody) ? createdBody.id : null;
    if (
      typeof rawId !== "number" ||
      !Number.isSafeInteger(rawId) ||
      rawId <= 0
    ) {
      return {
        ok: false,
        status: createResponse.status,
        error: "Brevo template creation response did not include a valid numeric template ID.",
      };
    }

    resolvedTemplateId = rawId;
  } else {
    action = "updated";
    resolvedTemplateId = config.templateId;
    const updateUrl = `${BREVO_SMTP_TEMPLATES_BASE_URL}/${resolvedTemplateId}`;

    const updateResult = await fetchWithTimeout(
      fetchImpl,
      updateUrl,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          "api-key": config.apiKey,
        },
        body: JSON.stringify(payload),
      },
      timeoutMs
    );

    if (!updateResult.ok) {
      return {
        ok: false,
        templateId: resolvedTemplateId,
        error: updateResult.isTimeout
          ? `Timed out while updating Brevo template ${resolvedTemplateId}.`
          : `Network error while updating Brevo template ${resolvedTemplateId}.`,
      };
    }

    const updateResponse = updateResult.response;
    if (updateResponse.status !== 204) {
      const err = await readSafeBrevoError(updateResponse, config.apiKey);
      return {
        ok: false,
        templateId: resolvedTemplateId,
        status: updateResponse.status,
        code: err.code,
        error: `Failed to update Brevo template ${resolvedTemplateId} (${err.summary}).`,
      };
    }
  }

  // Verify the saved template is active and recognized by Brevo as DOI-compatible.
  const verifyUrl = `${BREVO_SMTP_TEMPLATES_BASE_URL}/${resolvedTemplateId}`;
  const verifyResult = await fetchWithTimeout(
    fetchImpl,
    verifyUrl,
    {
      method: "GET",
      headers: {
        Accept: "application/json",
        "api-key": config.apiKey,
      },
    },
    timeoutMs
  );

  if (!verifyResult.ok) {
    return {
      ok: false,
      templateId: resolvedTemplateId,
      error: verifyResult.isTimeout
        ? `Template ${resolvedTemplateId} was ${action}, but timed out while verifying DOI compatibility.`
        : `Template ${resolvedTemplateId} was ${action}, but a network error occurred while verifying DOI compatibility.`,
    };
  }

  const verifyResponse = verifyResult.response;
  if (verifyResponse.status !== 200) {
    const err = await readSafeBrevoError(verifyResponse, config.apiKey);
    return {
      ok: false,
      templateId: resolvedTemplateId,
      status: verifyResponse.status,
      code: err.code,
      error: `Template ${resolvedTemplateId} was ${action}, but verification via GET failed (${err.summary}).`,
    };
  }

  let verifiedBody: unknown;
  try {
    verifiedBody = await verifyResponse.json();
  } catch {
    return {
      ok: false,
      templateId: resolvedTemplateId,
      error: `Template ${resolvedTemplateId} verification returned invalid JSON.`,
    };
  }

  if (!isPlainRecord(verifiedBody)) {
    return {
      ok: false,
      templateId: resolvedTemplateId,
      error: `Template ${resolvedTemplateId} verification returned an unexpected payload.`,
    };
  }

  const isActive = verifiedBody.isActive === true;
  const doiTemplate = verifiedBody.doiTemplate === true;

  if (!isActive || !doiTemplate) {
    const problems: string[] = [];
    if (!isActive) problems.push(`isActive=${String(verifiedBody.isActive)}`);
    if (!doiTemplate) {
      problems.push(`doiTemplate=${String(verifiedBody.doiTemplate)}`);
    }

    return {
      ok: false,
      templateId: resolvedTemplateId,
      error:
        `Brevo template ${resolvedTemplateId} failed DOI verification (${problems.join(", ")}). ` +
        `Ensure the template uses ${REQUIRED_DOI_PLACEHOLDER}, has tag "${tag}", is activated, and uses a verified Brevo sender.`,
    };
  }

  return {
    ok: true,
    action,
    templateId: resolvedTemplateId,
    isActive: true,
    doiTemplate: true,
  };
}
