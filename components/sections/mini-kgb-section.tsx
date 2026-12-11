"use client";

import { useState } from "react";
import { MINI_KGB_META, MINI_KGB_STEPS } from "@/data/mini-kgb";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";

/**
 * Interactive click-to-unfold CSS parchment scroll for the
 * "Create MiniKGB Yourself" tutorial section.
 *
 * Uses CSS Grid (`0fr` -> `1fr`) + `clip-path` reveal so the top roller stays
 * anchored while the parchment and bottom roller expand smoothly downward.
 */
export function MiniKgbSection() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section
      id="create-minikgb"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#040405] py-24 lg:py-32"
    >
      <GridBackground tone="neutral" size={64} withSpotlight />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <IntelligenceLabel tone="emerald">
            {MINI_KGB_META.eyebrow}
          </IntelligenceLabel>

          <h2 className="heading-section mt-5 font-bold text-white">
            {MINI_KGB_META.title}
          </h2>

          <p className="mt-3 text-base sm:text-lg italic text-neutral-400">
            {MINI_KGB_META.subtitle}
          </p>
        </div>

        {/* Interactive Parchment Scroll */}
        <div
          className={`mini-kgb-scroll mt-12 ${isOpen ? "is-open" : ""}`}
        >
          {/* Clickable Top Roller + Always-Visible Invitation Label */}
          <button
            type="button"
            className="scroll-trigger group w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-8 rounded-xl"
            aria-expanded={isOpen}
            aria-controls="mini-kgb-scroll-content"
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {/* Top Cylindrical Roller */}
            <span className="scroll-roller relative" aria-hidden="true">
              {/* Subtle intelligence document seal centered on the roller */}
              <span className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#5a4729]/45 bg-[#2a2113]/90 px-3.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#e8dcc2] shadow-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  <span>MINIKGB // DIY DOSSIER</span>
                </span>
              </span>
            </span>

            {/* Prominent Interactive Instruction Indicator */}
            <span className="mt-4 flex justify-center">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-500/35 bg-neutral-950/95 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 shadow-[0_8px_28px_rgba(0,0,0,0.65)] transition-colors group-hover:border-emerald-400/60 group-hover:text-emerald-200">
                <span className="scroll-pulse shrink-0" aria-hidden="true" />
                <span>
                  {isOpen
                    ? "ROLL UP THE GUIDE"
                    : "CLICK TO UNFOLD THE GUIDE"}
                </span>
                <span className="scroll-chevron font-sans text-sm leading-none" aria-hidden="true">
                  ↓
                </span>
              </span>
            </span>
          </button>

          {/* Expanding Grid Wrapper (0fr -> 1fr) */}
          <div
            id="mini-kgb-scroll-content"
            className="scroll-reveal mt-3"
            aria-hidden={!isOpen}
            inert={!isOpen}
          >
            <div className="scroll-reveal-inner">
              {/* Parchment Sheet */}
              <article className="scroll-paper px-5 py-9 sm:px-10 sm:py-12 lg:px-14 lg:py-14 text-neutral-900">
                {/* Parchment Document Header */}
                <header className="border-b border-[#8b734b]/30 pb-6">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6d5938]">
                    Architecture Blueprint · 10 Steps
                  </p>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                    {MINI_KGB_META.scrollHeading}
                  </h3>
                </header>

                {/* 10 Tutorial Steps */}
                <ol className="divide-y divide-[#8b734b]/25">
                  {MINI_KGB_STEPS.map((step) => (
                    <li
                      key={step.number}
                      className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6 sm:py-6"
                    >
                      <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#7b6239] shrink-0 sm:w-14">
                        {step.number}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-base sm:text-lg font-bold text-neutral-950">
                          {step.title}
                        </h4>
                        <p className="mt-1 text-sm sm:text-base leading-relaxed text-neutral-800">
                          {step.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Closing Statement */}
                <footer className="mt-4 rounded-xl border border-[#8b734b]/35 bg-[#ebe1cc]/75 p-5 sm:p-6">
                  <p className="text-sm sm:text-base leading-relaxed text-neutral-900">
                    <strong className="font-bold text-neutral-950">
                      {MINI_KGB_META.closingLead}
                    </strong>{" "}
                    {MINI_KGB_META.closingBody}
                  </p>
                  <p className="mt-2.5 font-mono text-xs italic text-[#5c4a2d]">
                    {MINI_KGB_META.closingDisclaimer}
                  </p>

                  <div className="mt-5 flex justify-end border-t border-[#8b734b]/25 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#7b6239]/40 bg-[#dfd2b4]/80 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-900 transition-colors hover:bg-[#d2c19c]"
                    >
                      <span>Roll up the guide</span>
                      <span aria-hidden="true">↑</span>
                    </button>
                  </div>
                </footer>
              </article>

              {/* Bottom Cylindrical Roller traveling with the lower edge */}
              <div className="scroll-bottom-roller" aria-hidden="true" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
