/**
 * Early-access Double Opt-In (DOI) subscription endpoint.
 *
 * Flow:
 *   1. Enforce durable Upstash Redis rate limiting when configured via HTTPS
 *      (`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN`). If both vars
 *      are absent, rate limiting is skipped with a warning to configure an
 *      independent Vercel Firewall WAF rule on `POST /api/early-access`.
 *      Partial or malformed Upstash configuration fails closed with 503.
 *   2. Enforce a strict 2 KB request body limit before calling `JSON.parse`.
 *   3. Validate input, inspect existing contact state in Brevo, and initiate
 *      Brevo's Double Opt-In confirmation email via `lib/brevo-doi.ts`.
 */
import { NextResponse } from "next/server";
import {
  handleEarlyAccessSubmission,
  readBoundedJsonBody,
} from "@/lib/brevo-doi";
import { checkEarlyAccessRateLimit } from "@/lib/rate-limit";

export async function POST(request: Request): Promise<NextResponse> {
  const rateLimit = await checkEarlyAccessRateLimit({
    request,
    env: process.env,
  });

  if (rateLimit.status === "config_error") {
    return NextResponse.json(
      { error: "Signup is temporarily unavailable. Please try again later." },
      { status: 503 }
    );
  }

  if (!rateLimit.allowed) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateLimit.retryAfterSeconds),
        },
      }
    );
  }

  const parsed = await readBoundedJsonBody(request);
  if (!parsed.ok) {
    return NextResponse.json(
      { error: parsed.error },
      { status: parsed.status }
    );
  }

  const result = await handleEarlyAccessSubmission({
    body: parsed.body,
    env: process.env,
  });

  return NextResponse.json(result.body, { status: result.status });
}
