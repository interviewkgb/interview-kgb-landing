/**
 * Client-side integration boundary for the InterviewKGB Founding Beta
 * Double Opt-In signup flow.
 *
 * Calls `app/api/early-access/route.ts`, which initiates Brevo's Double Opt-In
 * confirmation email. The success UI is shown only when the backend genuinely
 * accepts the DOI request.
 */
export interface SubscribeResult {
  ok: boolean;
  message?: string;
  error?: string;
}

export interface SubscribeOptions {
  website?: string;
}

export async function subscribeEarlyAccess(
  email: string,
  options: SubscribeOptions = {}
): Promise<SubscribeResult> {
  const response = await fetch("/api/early-access", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email,
      website: options.website ?? "",
    }),
  });

  const body = (await response.json().catch(() => ({}))) as Record<
    string,
    unknown
  >;

  if (!response.ok) {
    return {
      ok: false,
      error:
        typeof body.error === "string"
          ? body.error
          : "Unable to process your signup right now. Please try again shortly.",
    };
  }

  return {
    ok: true,
    message: typeof body.message === "string" ? body.message : undefined,
  };
}
