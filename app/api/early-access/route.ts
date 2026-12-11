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
