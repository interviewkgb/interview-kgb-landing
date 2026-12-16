"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";
import { getFieldProofVimeoUrl } from "@/lib/vimeo";

const FIELD_QUOTES = [
  {
    tag: "80% Exact Overlap",
    quote: "80% was exactly as we found.",
    detail: "Direct match between pre-interview research and actual interview questions.",
    accent: "brass" as const,
  },
  {
    tag: "Full Coverage",
    quote: "Basically everything.",
    detail: "Reported coverage of the questions that actually came up in the room.",
    accent: "crimson" as const,
  },
];

/**
 * Compact, high-trust 9:16 social-proof block placed directly below the Hero
 * interactive demo. Combines scannable pull-quotes on the left with a lazy
 * click-to-play vertical Vimeo embed on the right (zero Vimeo requests on
 * initial page load and zero global player.js).
 */
export function FieldProofSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const playerCardRef = useRef<HTMLDivElement>(null);
  const playTriggerRef = useRef<HTMLButtonElement>(null);

  const playbackUrl = isPlaying ? getFieldProofVimeoUrl() : null;

  const startPlayback = useCallback((scrollIntoView = false) => {
    setIsPlaying(true);
    if (scrollIntoView && playerCardRef.current) {
      playerCardRef.current.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
    }
  }, []);

  const stopPlayback = useCallback(() => {
    setIsPlaying(false);
    window.requestAnimationFrame(() => {
      playTriggerRef.current?.focus();
    });
  }, []);

  return (
    <Reveal
      id="field-proof"
      className="relative overflow-x-clip border-b border-neutral-900 bg-[#040406] py-14 sm:py-16 lg:py-20 scroll-mt-20"
    >
      <GridBackground tone="brass" size={64} />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Left column: Scannable accuracy proof & quotes */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-accent-brass/30 bg-accent-brass/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-brass">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent-brass"
              />
              <span>Field Verification · 3 Engineer Opinions</span>
            </div>

            <h2 className="heading-section mt-4 font-bold text-white">
              Does the research actually match{" "}
              <span className="text-accent-crimson-light">
                real interview questions?
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-neutral-300">
              We asked engineers how many of their actual interview questions
              were covered by our preparation research. Watch their unscripted
              answers directly.
            </p>

            {/* Scannable pull-quote cards for non-video watchers */}
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {FIELD_QUOTES.map((item) => (
                <div
                  key={item.tag}
                  className="relative overflow-hidden rounded-xl border border-neutral-800/90 bg-neutral-950/90 p-4 transition-colors hover:border-neutral-700/90"
                >
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent ${
                      item.accent === "crimson"
                        ? "via-accent-crimson/55"
                        : "via-accent-brass/55"
                    } to-transparent`}
                  />
                  <p
                    className={`font-mono text-[10px] font-semibold uppercase tracking-[0.16em] ${
                      item.accent === "crimson"
                        ? "text-accent-crimson-light"
                        : "text-accent-brass"
                    }`}
                  >
                    {item.tag}
                  </p>
                  <blockquote className="mt-2 text-base sm:text-lg font-semibold leading-snug tracking-tight text-white">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-400">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {!isPlaying ? (
                <button
                  type="button"
                  onClick={() => startPlayback(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-black shadow-sm transition-colors hover:bg-neutral-200 cursor-pointer"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5 text-accent-crimson"
                  >
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                  <span>Watch 3 Opinions</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={stopPlayback}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-700 bg-neutral-900 px-5 py-2.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-600 hover:text-white cursor-pointer"
                >
                  <span>Close Video</span>
                </button>
              )}

              <Link
                href="#early-access"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/70 px-5 py-2.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
              >
                <span>Get Free Beta Access</span>
                <span aria-hidden="true">→</span>
              </Link>
            </div>

            <p className="mt-4 font-mono text-[11px] text-neutral-500">
              Unscripted reactions from 3 engineers asked how many of their real
              interview questions were covered.
            </p>
          </div>

          {/* Right column: Vertical 9:16 Click-to-Play Dossier Video Frame */}
          <div
            ref={playerCardRef}
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[272px] sm:max-w-[296px]">
              {/* Restrained obsidian/crimson ambient lift */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 -z-10 rounded-[28px] bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(225,29,46,0.18),transparent_72%)] blur-xl"
              />

              <div className="overflow-hidden rounded-2xl border border-neutral-800/90 bg-[#070709] p-2 shadow-[0_24px_70px_rgba(0,0,0,0.85)]">
                {/* Compact top dossier bar */}
                <div className="flex items-center justify-between gap-2 px-2 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        isPlaying
                          ? "bg-accent-crimson animate-pulse"
                          : "bg-accent-brass"
                      }`}
                    />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-neutral-300">
                      3 Opinions · 9:16
                    </span>
                  </div>

                  {isPlaying ? (
                    <button
                      type="button"
                      onClick={stopPlayback}
                      aria-label="Stop 3 opinions video"
                      className="rounded border border-neutral-700 bg-neutral-900 px-1.5 py-0.5 font-mono text-[10px] text-neutral-300 transition-colors hover:border-neutral-500 hover:text-white cursor-pointer"
                    >
                      Close ×
                    </button>
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Unscripted
                    </span>
                  )}
                </div>

                {/* True 9:16 vertical video viewport */}
                <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-neutral-800/80 bg-[#050506]">
                  {isPlaying && playbackUrl ? (
                    <iframe
                      src={playbackUrl}
                      title="3 opinions — Interview KGB"
                      allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                      allowFullScreen
                      referrerPolicy="strict-origin-when-cross-origin"
                      loading="eager"
                      className="block h-full w-full border-0 bg-black"
                    />
                  ) : (
                    <button
                      ref={playTriggerRef}
                      type="button"
                      onClick={() => startPlayback(false)}
                      aria-label="Play 3 engineer opinions video"
                      className="group relative flex h-full w-full flex-col items-center justify-between overflow-hidden p-5 text-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent-brass"
                    >
                      {/* Subtle dark architectural grid & noir vignette */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                          backgroundSize: "32px 32px",
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(225,29,46,0.18)_0%,rgba(5,5,6,0.65)_60%,#050506_100%)]"
                      />

                      {/* Top pill */}
                      <div className="relative z-10 w-full flex justify-center">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-brass/30 bg-black/80 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-brass">
                          Real Candidate Clips
                        </span>
                      </div>

                      {/* Center Play Button */}
                      <div className="relative z-10 flex flex-col items-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-accent-crimson/60 bg-black/85 shadow-[0_0_40px_rgba(225,29,46,0.35)] transition-all duration-300 group-hover:scale-105 group-hover:border-accent-crimson-light/85 group-hover:shadow-[0_0_54px_rgba(225,29,46,0.5)]">
                          <svg
                            className="h-6 w-6 translate-x-0.5 text-accent-brass transition-transform duration-300 group-hover:scale-110"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <polygon points="6 4 20 12 6 20 6 4" />
                          </svg>
                        </span>
                        <span className="mt-3 font-mono text-[10px] uppercase tracking-[0.16em] text-neutral-300 group-hover:text-white transition-colors">
                          Play with sound
                        </span>
                      </div>

                      {/* Bottom quote caption overlay */}
                      <div className="relative z-10 w-full rounded-xl border border-neutral-800/90 bg-black/80 p-3.5 text-left backdrop-blur-sm">
                        <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.16em] text-accent-brass">
                          Inside this clip
                        </p>
                        <p className="mt-1.5 text-xs font-semibold text-white leading-snug">
                          &ldquo;80% was exactly as we found&rdquo;
                        </p>
                        <p className="mt-1 text-xs text-neutral-300 leading-snug">
                          &ldquo;Basically everything&rdquo;
                        </p>
                      </div>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
