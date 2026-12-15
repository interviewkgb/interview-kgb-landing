/**
 * Paid Early Access Double Opt-In (DOI) signup endpoint.
 *
 * POST /api/paid-early-access:
 *   1. Enforces the same durable Upstash Redis rate limiting (HTTPS-only,
 *      trusted Vercel IP extraction) used by `/api/early-access`.
 *   2. Enforces a strict 2 KB request body limit before calling `JSON.parse`.
 *   3. Independently verifies Free Founding Beta (list ID 3) is SOLD OUT.
 *   4. Triggers Brevo's DOI flow exclusively for Paid Early Access list ID 4
 *      (`BREVO_PAID_EARLY_ACCESS_LIST_ID`) and Paid Early Access template
 *      (`BREVO_PAID_EARLY_ACCESS_DOI_TEMPLATE_ID`).
 */
import { NextResponse } from "next/server";
import { readBoundedJsonBody } from "@/lib/brevo-doi";
import { handlePaidEarlyAccessSubmission } from "@/lib/paid-early-access";
import { checkEarlyAccessRateLimit } from "@/lib/rate-limit";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  Pragma: "no-cache",
};

export async function POST(request: Request): Promise<NextResponse> {
  const rateLimit = await checkEarlyAccessRateLimit({
    request,
    env: process.env,
  });

  if (rateLimit.status === "config_error") {
    return NextResponse.json(
      { error: "Signup is temporarily unavailable. Please try again later." },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          ...NO_STORE_HEADERS,
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const parsed = await readBoundedJsonBody(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status, headers: NO_STORE_HEADERS }
    );
  }

  const result = await handlePaidEarlyAccessSubmission({
    body: parsed.body,
    env: process.env,
  });

  return NextResponse.json(result.body, {
    status: result.status,
    headers: NO_STORE_HEADERS,
  });
}
