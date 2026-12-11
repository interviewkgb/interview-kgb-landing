/**
 * Integration boundary for the Founder's Early-Access list.
 *
 * The form layer calls subscribeEarlyAccess(). The implementation lives in
 * app/api/early-access/route.ts and can be swapped for a CRM/email provider
 * (e.g. ConvertKit, Mailchimp, Resend) without touching the form component.
 *
 * The success UI is shown only when the backend genuinely accepts the
 * subscription — it is never faked locally.
 */
export interface SubscribeResult {
  ok: boolean;
  error?: string;
}

export async function subscribeEarlyAccess(
  email: string
): Promise<SubscribeResult> {
  const response = await fetch("/api/early-access", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });

  const body = (await response.json().catch(() => ({}))) as Record<string, unknown>;

  if (!response.ok) {
    return {
      ok: false,
      error: typeof body.error === "string" ? body.error : "Subscription failed.",
    };
  }

  return { ok: true };
}
