"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { subscribeEarlyAccess } from "@/lib/early-access";

export interface EarlyAccessFormProps {
  onSuccess?: (email: string) => void;
  variant?: "stacked" | "inline";
  submitLabel?: string;
  reassurance?: string;
}

const EMAIL_ERROR = "Please enter a valid email address.";
const CONFIRMATION_MESSAGE =
  "Check your inbox for a confirmation email. You must confirm your email address before joining the InterviewKGB Founding Beta Wishlist.";

export function EarlyAccessForm({
  onSuccess,
  variant = "stacked",
  submitLabel = "Get Free Beta Access",
  reassurance,
}: EarlyAccessFormProps = {}) {
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [successMessage, setSuccessMessage] = useState<string>(
    CONFIRMATION_MESSAGE
  );
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const isValidEmail = (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      setTouched(true);

      if (!isValidEmail(email)) {
        setError(EMAIL_ERROR);
        return;
      }

      setStatus("submitting");
      setError(null);

      try {
        const result = await subscribeEarlyAccess(email, { website });

        if (!result.ok) {
          setStatus("error");
          setError(result.error ?? "Something went wrong. Please try again.");
          return;
        }

        setSuccessMessage(result.message ?? CONFIRMATION_MESSAGE);
        setStatus("success");
        onSuccess?.(email);
      } catch {
        setStatus("error");
        setError("Something went wrong. Please try again.");
      }
    },
    [email, website, onSuccess]
  );

  const handleReset = useCallback(() => {
    setEmail("");
    setWebsite("");
    setStatus("idle");
    setError(null);
    setTouched(false);
  }, []);

  const inputId =
    variant === "inline" ? "hero-beta-email" : "early-access-email";
  const showValidationError = touched && !isValidEmail(email);

  if (variant === "inline") {
    if (status === "success") {
      return (
        <div
          className="rounded-xl border border-accent-brass/35 bg-accent-brass/10 px-5 py-4 text-sm text-[#F5F5F4]"
          role="status"
          aria-live="polite"
        >
          <p className="font-semibold text-accent-brass">
            Confirm your email address
          </p>
          <p className="mt-1 text-xs text-neutral-300 leading-relaxed">
            {successMessage}
          </p>
        </div>
      );
    }

    return (
      <form onSubmit={handleSubmit} className="w-full" noValidate>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor={`${inputId}-website`}>Website</label>
          <input
            id={`${inputId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <label htmlFor={inputId} className="sr-only">
              Email address
            </label>
            <input
              id={inputId}
              name="email"
              type="email"
              autoComplete="email"
              required
              autoCapitalize="none"
              spellCheck="false"
              disabled={status === "submitting"}
              className={cn(
                "h-12 w-full rounded-lg border bg-black px-4 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:ring-1 disabled:opacity-60",
                showValidationError
                  ? "border-rose-500/70 focus:border-rose-500 focus:ring-rose-500"
                  : "border-neutral-800 hover:border-neutral-700 focus:border-accent-crimson focus:ring-accent-crimson"
              )}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched(true)}
              placeholder="you@email.com"
            />
          </div>
          <Button
            type="submit"
            variant="crimson"
            size="lg"
            className="h-12 shrink-0 px-6"
            disabled={status === "submitting"}
          >
            <span>
              {status === "submitting" ? "Joining…" : submitLabel}
            </span>
            {status !== "submitting" && <span aria-hidden="true">→</span>}
          </Button>
        </div>

        {showValidationError && (
          <p className="mt-2 text-xs text-rose-400" role="alert">
            {EMAIL_ERROR}
          </p>
        )}

        {status === "error" && (
          <p className="mt-2 text-xs text-rose-300" role="alert">
            {error}
          </p>
        )}

        {reassurance && (
          <p className="mt-2.5 font-mono text-[11px] text-neutral-400">
            {reassurance}
          </p>
        )}
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
      >
        <label htmlFor={`${inputId}-website`}>Website</label>
        <input
          id={`${inputId}-website`}
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={inputId}
          className="text-xs font-medium uppercase tracking-wide text-neutral-300"
        >
          Email address
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          autoComplete="email"
          required
          autoCapitalize="none"
          spellCheck="false"
          disabled={status === "submitting"}
          className={cn(
            "h-11 w-full rounded-lg border bg-black px-3.5 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:ring-1 disabled:opacity-60",
            showValidationError
              ? "border-rose-500/70 focus:border-rose-500 focus:ring-rose-500"
              : "border-neutral-800 hover:border-neutral-700 focus:border-accent-crimson focus:ring-accent-crimson"
          )}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="you@email.com"
        />
        {showValidationError && (
          <p className="text-xs text-rose-400" role="alert">
            {EMAIL_ERROR}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="crimson"
        size="lg"
        className="w-full"
        disabled={status === "submitting"}
      >
        <span>
          {status === "submitting" ? "Joining…" : submitLabel}
        </span>
        {status !== "submitting" && <span aria-hidden="true">→</span>}
      </Button>

      {status === "error" && (
        <div
          className="flex flex-wrap items-center gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-xs text-rose-300"
          role="alert"
        >
          <span aria-hidden="true">✕</span>
          <span>{error}</span>
          <button
            type="button"
            onClick={handleReset}
            className="ml-auto underline underline-offset-2 hover:text-white transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {status === "success" && (
        <div
          className="flex items-start gap-2 rounded-lg border border-accent-brass/30 bg-accent-brass/10 px-3.5 py-2.5 text-xs text-accent-brass leading-relaxed"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true" className="font-bold">
            ✓
          </span>
          <span>{successMessage}</span>
        </div>
      )}
    </form>
  );
}
