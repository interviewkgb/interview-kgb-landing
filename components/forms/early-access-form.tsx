"use client";

import { useCallback, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { subscribeEarlyAccess } from "@/lib/early-access";

export interface EarlyAccessFormProps {
  onSuccess?: (email: string) => void;
}

const EMAIL_ERROR =
  "Please enter a valid email address.";

export function EarlyAccessForm({ onSuccess }: EarlyAccessFormProps = {}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  const isValidEmail = (value: string) => {
    // Simple, deliberate validation: HTML5 email input + a sanity check.
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  };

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
        const result = await subscribeEarlyAccess(email);

        if (!result.ok) {
          setStatus("error");
          setError(result.error ?? "Something went wrong. Please try again.");
          return;
        }

        // The backend genuinely accepted the subscription — only then do we
        // show a success state.
        setStatus("success");
        onSuccess?.(email);
      } catch {
        setStatus("error");
        setError("Something went wrong. Please try again.");
      }
    },
    [email, onSuccess]
  );

  const handleReset = useCallback(() => {
    setEmail("");
    setStatus("idle");
    setError(null);
    setTouched(false);
  }, []);

  const inputId = "early-access-email";

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md flex flex-col gap-3"
      noValidate
    >
      <div className="flex flex-col gap-1.5">
        <label htmlFor={inputId} className="text-xs font-mono font-semibold uppercase tracking-tighter text-text-secondary">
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
            "flex h-11 w-full rounded border border-border bg-black/40 px-4 text-sm text-text-primary placeholder:text-text-muted focus-visible:outline-2 focus-visible:outline-accent-emerald transition-colors disabled:opacity-60",
            (touched || status === "submitting") && !isValidEmail(email)
              ? "border-accent-crimson bg-red/5"
              : "hover:border-border-hover"
          )}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="you@company.com"
        />
        {touched && !isValidEmail(email) && (
          <p className={cn("text-xs text-accent-crimson")} role="alert">
            {EMAIL_ERROR}
          </p>
        )}
      </div>

      <Button
        type="submit"
        variant="primary"
        size="lg"
        disabled={status === "submitting" || !isValidEmail(email)}
      >
        {status === "submitting" ? "Joining…" : "Join the Early-Access List"}
      </Button>

      {status === "error" && (
        <div className="flex items-start gap-2 text-xs text-accent-crimson" role="alert">
          <span aria-hidden="true">⚠</span>
          {error}
          <button
            type="button"
            onClick={handleReset}
            className="ml-1 underline underline-offset-2 hover:text-accent-emerald transition-colors"
          >
            Try again
          </button>
        </div>
      )}

      {status === "success" && (
        <div className="flex items-start gap-2 text-xs text-accent-emerald" role="status">
          <span aria-hidden="true">✓</span>
          You&apos;re on the list. We&apos;ll notify you before the Kickstarter launch.
        </div>
      )}
    </form>
  );
}
