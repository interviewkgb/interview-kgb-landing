/**
 * Early-access subscription endpoint.
 *
 * PRODUCTION LIMITATION:
 * This route currently persists subscriptions to `submissions.json` on the
 * local filesystem via `fs.writeFileSync`. That works for local development
 * only and is NOT reliable or production-ready on serverless platforms such
 * as Vercel, where the deployment filesystem is read-only/ephemeral and
 * concurrent invocations do not share local disk state.
 *
 * Recommended production replacements:
 * 1. Persistent database (e.g., Neon Postgres or Upstash Redis) for durable,
 *    deduplicated subscriber storage (`email`, `subscribed_at`, `source`).
 * 2. Email/CRM provider API (e.g., Resend Audiences, Loops, ConvertKit, or
 *    Mailchimp) to store subscribers and trigger launch/confirmation emails.
 */
import { NextResponse } from "next/server";
import { writeFileSync, existsSync, mkdirSync, readFileSync } from "fs";
import { join } from "path";

const SUBSCRIPTIONS_FILE = join(process.cwd(), "submissions.json");

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function readSubscriptions(): Array<{ email: string; subscribedAt: string }> {
  try {
    if (!existsSync(SUBSCRIPTIONS_FILE)) return [];
    const data = readFileSync(SUBSCRIPTIONS_FILE, "utf8");
    const parsed = JSON.parse(data);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function appendSubscription(email: string): void {
  mkdirSync(process.cwd(), { recursive: true });
  const list = readSubscriptions();
  list.push({ email: email.toLowerCase().trim(), subscribedAt: new Date().toISOString() });
  writeFileSync(SUBSCRIPTIONS_FILE, JSON.stringify(list, null, 2));
}

export async function POST(request: Request): Promise<NextResponse> {
  let body: { email?: unknown };
  try {
    body = (await request.json()) as { email?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!email || !isValidEmail(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  // Genuinely accept the subscription: persist it so the success state in the
  // form is truthful. Wire this to a CRM/email provider when one is available.
  appendSubscription(email);

  return NextResponse.json({ ok: true, email }, { status: 201 });
}
