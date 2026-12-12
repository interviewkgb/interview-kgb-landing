"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

export interface PromoVideoPlaceholderProps {
  /** Optional video source. When provided, a real <video> is rendered so the
   * actual promotional video can be swapped in without restructuring. */
  src?: string;
  /** Optional poster image shown before playback. */
  poster?: string;
  className?: string;
}

/**
 * Full-width 16:9 cinematic video frame surrounded by technical metadata.
 * Combines the Remotion chaos-to-intelligence art direction with
 * rp-interviews-investigator's neutral-950 borders and surfaces.
 */
export function PromoVideoPlaceholder({
  src,
  poster,
  className,
}: PromoVideoPlaceholderProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-neutral-800 bg-[#070709] shadow-[0_32px_100px_rgba(0,0,0,0.9)]",
        className
      )}
    >
      {/* Top technical frame metadata bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 bg-neutral-950/90 px-4 py-2.5 font-mono text-[11px]">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]"
          />
          <span className="font-semibold uppercase tracking-[0.16em] text-neutral-200">
            InterviewKGB // Product Briefing
          </span>
        </div>
        <div className="flex items-center gap-3 text-neutral-500">
          <span className="hidden sm:inline">NARRATIVE: CHAOS → DOSSIER</span>
          <span className="rounded border border-neutral-800 bg-neutral-900 px-2 py-0.5 text-[10px] text-neutral-300">
            16:9 · BRIEFING REEL
          </span>
        </div>
      </div>

      {/* Main 16:9 viewport */}
      <div className="relative aspect-video w-full overflow-hidden bg-[#050507]">
        {src ? (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            controls
            playsInline
            preload="metadata"
            poster={poster}
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <>
            {/* Architectural 64px grid & split crimson-to-emerald ambient lighting */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "56px 56px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_55%_at_22%_50%,rgba(244,63,94,0.12)_0%,transparent_70%),radial-gradient(ellipse_52%_60%_at_78%_50%,rgba(16,185,129,0.14)_0%,transparent_72%)]"
            />

            {/* Background visual story silhouette: Left (Chaos tabs) -> Right (Structured Dossier) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 hidden md:grid md:grid-cols-12 items-center px-10 lg:px-14 gap-6 opacity-55"
              style={{
                maskImage:
                  "linear-gradient(90deg, #000 0%, #000 28%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0.18) 58%, #000 72%, #000 100%)",
                WebkitMaskImage:
                  "linear-gradient(90deg, #000 0%, #000 28%, rgba(0,0,0,0.18) 42%, rgba(0,0,0,0.18) 58%, #000 72%, #000 100%)",
              }}
            >
              {/* Left side: scattered crimson-accented browser cards */}
              <div className="col-span-4 space-y-3">
                <div className="rounded-lg border border-rose-500/30 bg-neutral-950/90 p-3 -rotate-2">
                  <div className="flex items-center justify-between font-mono text-[10px] text-rose-400">
                    <span>r/cscareerquestions</span>
                    <span>+41 tabs</span>
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-400 truncate">
                    Conflicting loop reports &amp; unverified advice
                  </p>
                </div>
                <div className="ml-5 rounded-lg border border-rose-500/25 bg-neutral-950/90 p-3 rotate-1">
                  <div className="flex items-center justify-between font-mono text-[10px] text-rose-300">
                    <span>archive-2021.html</span>
                    <span>OUTDATED</span>
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-500 truncate">
                    Generic Top-50 questions · zero team context
                  </p>
                </div>
              </div>

              {/* Center space reserved for play emblem + connecting signal trace */}
              <div className="col-span-4 flex items-center justify-center">
                <div className="h-px w-full bg-gradient-to-r from-rose-500/40 via-neutral-700 to-emerald-400/60" />
              </div>

              {/* Right side: structured emerald intelligence dossier */}
              <div className="col-span-4 space-y-2.5">
                <div className="rounded-xl border border-emerald-500/30 bg-neutral-950/95 p-3.5 shadow-[0_0_30px_rgba(16,185,129,0.12)]">
                  <div className="flex items-center justify-between font-mono text-[10px]">
                    <span className="text-emerald-400">DOSSIER · READY</span>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-emerald-300">
                      Direct Evidence
                    </span>
                  </div>
                  <p className="mt-2 text-xs font-medium text-neutral-200">
                    Signals cross-referenced · Ranked prep brief
                  </p>
                  <div className="mt-2 flex gap-1.5 font-mono text-[9px] text-neutral-400">
                    <span className="rounded border border-neutral-800 bg-neutral-900 px-1.5 py-0.5">
                      [1] Eng Blog
                    </span>
                    <span className="rounded border border-neutral-800 bg-neutral-900 px-1.5 py-0.5">
                      [2] JD Rubric
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Subtle edge vignette */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_28%,rgba(0,0,0,0.82)_96%)]"
            />

            {/* Foreground centerpiece play lockup */}
            <Link
              href="#the-dossier"
              aria-label="Preview the sample dossier below"
              className="group absolute inset-0 flex flex-col items-center justify-center px-4 sm:px-6 text-center focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-[-4px]"
            >
              <div className="flex h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 items-center justify-center rounded-full border border-emerald-400/35 bg-black/80 shadow-[0_0_40px_rgba(16,185,129,0.22)] transition-transform duration-300 group-hover:scale-105 group-hover:border-emerald-400/60">
                <svg
                  className="h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 translate-x-0.5 text-emerald-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <polygon points="6 4 20 12 6 20 6 4" />
                </svg>
              </div>

              <div className="mt-2.5 sm:mt-5 rounded-xl border border-neutral-800/90 bg-black/85 px-3 py-2 sm:px-4 sm:py-2.5 backdrop-blur-xs max-w-[320px] sm:max-w-none transition-colors group-hover:border-emerald-500/35">
                <p className="font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] sm:tracking-[0.2em] text-emerald-400">
                  Product Walkthrough · Pre-Launch Preview
                </p>
                <p className="mt-0.5 sm:mt-1 text-[11px] sm:text-sm text-neutral-300 leading-snug">
                  See how scattered company research becomes a ranked interview briefing
                </p>
                <p className="mt-1 font-mono text-[10px] text-neutral-400 group-hover:text-emerald-300 transition-colors">
                  Preview the sample dossier below ↓
                </p>
              </div>
            </Link>
          </>
        )}
      </div>

      {/* Bottom technical metadata strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-800/80 bg-neutral-950/90 px-4 py-2.5 font-mono text-[11px] text-neutral-500">
        <span>
          AI-POWERED INTERVIEW INTELLIGENCE · EVIDENCE-BACKED PREP
        </span>
        <span className="text-emerald-400/90">
          DOCUMENTED FINDINGS · INFERRED SIGNALS · RANKED PRIORITIES
        </span>
      </div>
    </div>
  );
}
