/**
 * Early-access Double Opt-In (DOI) subscription endpoint.
 *
 * Delegates validation and Brevo DOI dispatch to `lib/brevo-doi.ts` using
 * `POST https://api.brevo.com/v3/contacts/doubleOptinConfirmation`.
 *
 * Remaining production hardening:
 *   Configure durable rate limiting at the edge (e.g. Vercel Firewall WAF
 *   rate-limiting rule on `/api/early-access`) or backed by a shared store
 *   such as Upstash Redis. In-memory rate limiting is intentionally omitted
 *   because serverless instances do not share memory.
 */
import { NextResponse } from "next/server";
import { handleEarlyAccessSubmission } from "@/lib/brevo-doi";

export async function POST(request: Request): Promise<NextResponse> {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request body." },
      { status: 400 }
    );
  }

  const result = await handleEarlyAccessSubmission({
    body,
    env: process.env,
  });

  return NextResponse.json(result.body, { status: result.status });
}
