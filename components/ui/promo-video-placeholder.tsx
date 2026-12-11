"use client";

import { cn } from "@/lib/utils";

export interface PromoVideoPlaceholderProps {
  /** Optional video source. When provided, a real <video> is rendered so the
   * actual promotional video can be swapped in without restructuring. */
  src?: string;
  /** Optional poster image shown before playback. */
  poster?: string;
  className?: string;
}

export function PromoVideoPlaceholder({
  src,
  poster,
  className,
}: PromoVideoPlaceholderProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-border bg-surface aspect-video shadow-[0_20px_60px_rgba(0,0,0,0.6)]",
        className
      )}
    >
      {src ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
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
          {/* Dossier-inspired visual background for the placeholder. */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,_rgba(16,185,129,0.06)_0%_,_transparent_70%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_30%,rgba(0,0,0,0.25)_60%,transparent)] pointer-events-none" />

          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none text-text-primary">
            <div className="relative flex items-center justify-center mb-6">
              <div className="relative z-10 w-14 h-14 rounded-full border border-border/60 bg-black/40 flex items-center justify-center">
                <svg
                  className="w-6 h-6 text-accent-emerald ml-[3px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polygon points="5 3 19 12 5 21 5 3" />
                </svg>
              </div>
              <div className="absolute inset-0 rounded-full border border-accent-emerald/20 animate-ping" aria-hidden="true" />
            </div>

            <div className="text-center">
              <p className="mb-1 font-mono text-xs font-semibold tracking-widest text-accent-emerald uppercase">
                interview kgb // product briefing
              </p>
              <p className="text-sm font-medium text-text-secondary">
                Promotional video coming soon
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
