"use client";

import { useCallback, useEffect, useState } from "react";
import { EarlyAccessForm } from "@/components/forms/early-access-form";
import {
  fetchBetaSpotsClient,
  type BetaSpotsClientSnapshot,
} from "@/lib/early-access";

export interface EarlyAccessCardProps {
  initialSpots: BetaSpotsClientSnapshot | null;
  isLoading?: boolean;
}

function formatSpotsBadge(
  spots: BetaSpotsClientSnapshot | null,
  isLoading: boolean
): {
  label: string;
  tone: "brass" | "crimson" | "neutral";
} {
  if (isLoading) {
    return { label: "Checking spots…", tone: "neutral" };
  }

  if (!spots) {
    return { label: "Spots unavailable", tone: "neutral" };
  }

  if (spots.soldOut || spots.remainingSpots <= 0) {
    return { label: "SOLD OUT", tone: "crimson" };
  }

  return {
    label:
      spots.remainingSpots === 1
        ? "1 Spot left"
        : `${spots.remainingSpots} Spots left`,
    tone: "brass",
  };
}

export function EarlyAccessCard({
  initialSpots,
  isLoading = false,
}: EarlyAccessCardProps) {
  const [spots, setSpots] = useState<BetaSpotsClientSnapshot | null>(
    initialSpots
  );
  const [loading, setLoading] = useState<boolean>(isLoading);
  const [preservedEmail, setPreservedEmail] = useState<string>("");
  const [transitionedFromFree, setTransitionedFromFree] =
    useState<boolean>(false);

  useEffect(() => {
    setSpots(initialSpots);
    setLoading(isLoading);
  }, [initialSpots, isLoading]);

  const refreshSpots = useCallback(async () => {
    const result = await fetchBetaSpotsClient();
    if (result.ok) {
      setSpots(result.data);
      setLoading(false);
    }
  }, []);

  // Refresh availability when a visitor returns to the tab (for example,
  // right after clicking a confirmation link in their email client).
  useEffect(() => {
    if (isLoading) return;

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        void refreshSpots();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [isLoading, refreshSpots]);

  // Race-condition handler: Free Founding Beta became full right before the
  // visitor submitted. Switch immediately to Paid Early Access, preserve their
  // typed email, and require explicit submission (never auto-subscribe).
  const handleSoldOutTransition = useCallback((emailEntered: string) => {
    setPreservedEmail(emailEntered);
    setTransitionedFromFree(true);
    setSpots((prev) => ({
      capacity: prev?.capacity ?? 50,
      confirmedSubscribers: prev?.confirmedSubscribers ?? 50,
      pendingReservations: prev?.pendingReservations ?? 0,
      remainingSpots: 0,
      soldOut: true,
    }));
  }, []);

  // If a pending free-beta hold expired and a spot reopened while viewing Paid
  // Early Access, refresh availability from the server so the free form shows.
  const handleFreeBetaReopened = useCallback(() => {
    setTransitionedFromFree(false);
    void refreshSpots();
  }, [refreshSpots]);

  const handleFreeSignupSuccess = useCallback(() => {
    // Re-fetch availability so pending reservations reflect in the badge.
    void refreshSpots();
  }, [refreshSpots]);

  const badge = formatSpotsBadge(spots, loading);
  const isSoldOut = Boolean(
    spots?.soldOut || (spots && spots.remainingSpots <= 0)
  );

  const badgeClass =
    badge.tone === "crimson"
      ? "border-accent-crimson/60 bg-accent-crimson/20 text-accent-crimson-light font-semibold"
      : badge.tone === "brass"
        ? "border-accent-brass/25 bg-accent-brass/10 text-accent-brass"
        : "border-neutral-700 bg-neutral-900 text-neutral-400";

  if (isSoldOut) {
    return (
      <div
        data-testid="paid-early-access-card"
        className="relative overflow-hidden rounded-xl border border-accent-brass/40 bg-gradient-to-b from-[#120f0b] via-[#0a0909] to-[#08080a] p-6 sm:p-7 shadow-[0_0_0_1px_rgba(212,184,120,0.12),0_20px_50px_rgba(0,0,0,0.7)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-accent-crimson via-accent-brass to-accent-crimson"
        />

        <div className="mb-5 flex items-center justify-between gap-3 border-b border-accent-brass/20 pb-3.5">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-accent-brass">
            PAID EARLY ACCESS
          </span>
          <span
            data-testid="beta-spots-badge"
            aria-live="polite"
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${badgeClass}`}
          >
            {badge.label}
          </span>
        </div>

        <div className="mb-5 rounded-lg border border-accent-crimson/40 bg-accent-crimson/10 px-4 py-3">
          <p className="text-sm font-bold text-white">
            Free Founding Beta is full.
          </p>
          <p className="mt-0.5 text-xs text-neutral-300 leading-relaxed">
            We&apos;ve reached our limit of 50 free early testers.
          </p>
        </div>

        {transitionedFromFree && (
          <div
            role="status"
            aria-live="polite"
            className="mb-4 rounded-lg border border-accent-brass/40 bg-accent-brass/10 px-3.5 py-2.5 text-xs text-accent-brass leading-relaxed"
          >
            The final Free Founding Beta spot was just taken. Your email has
            been kept below—submit explicitly if you&apos;d like to join the
            Paid Early Access interest list.
          </div>
        )}

        <div className="mb-5 space-y-1.5">
          <p className="text-sm font-semibold text-white">
            Still interested in InterviewKGB?
          </p>
          <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
            Leave your email to join our Paid Early Access interest list.
            We&apos;ll contact you with details when paid access becomes
            available.
          </p>
        </div>

        <EarlyAccessForm
          key="paid-early-access"
          mode="paid"
          initialEmail={preservedEmail}
          submitLabel="Join Paid Early Access List"
          onFreeBetaAvailable={handleFreeBetaReopened}
        />

        <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
          No payment is required now. Joining this list does not commit you to
          purchasing.
        </p>
      </div>
    );
  }

  return (
    <div
      data-testid="free-beta-card"
      className="rounded-xl border border-neutral-800 bg-neutral-950/95 p-6 sm:p-7"
    >
      <div className="mb-5 flex items-center justify-between gap-3 border-b border-neutral-800/80 pb-3.5">
        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-accent-brass">
          Founding Beta Access
        </span>
        <span
          data-testid="beta-spots-badge"
          aria-live="polite"
          className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${badgeClass}`}
        >
          {badge.label}
        </span>
      </div>

      <EarlyAccessForm
        key="free-beta"
        mode="free"
        submitLabel="Get Free Beta Access"
        onSuccess={handleFreeSignupSuccess}
        onSoldOut={handleSoldOutTransition}
      />

      <p className="mt-4 text-xs text-neutral-400 leading-relaxed">
        Free during beta. Limited to 50 early testers. No payment required.
      </p>
    </div>
  );
}
