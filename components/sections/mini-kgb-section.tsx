"use client";

import { useCallback, useRef, useState } from "react";
import { MINI_KGB_META, MINI_KGB_STEPS } from "@/data/mini-kgb";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";

/**
 * Fluted dark-steel and aged-brass conical spindle finial.
 * Rendered symmetrically on both ends of the top and bottom scroll rods.
 */
function SpindleFinial({
  side,
  variant = "top",
}: {
  side: "left" | "right";
  variant?: "top" | "bottom";
}) {
  const idPrefix = `${variant}-${side}`;
  return (
    <svg
      viewBox="0 0 54 64"
      aria-hidden="true"
      className={`scroll-spindle ${
        variant === "bottom" ? "scroll-spindle--bottom" : ""
      } ${side === "right" ? "scale-x-[-1]" : ""}`}
    >
      <defs>
        {/* Dark fluted gunmetal-steel cylindrical gradient */}
        <linearGradient id={`${idPrefix}-steel`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1b1e24" />
          <stop offset="18%" stopColor="#5e6673" />
          <stop offset="30%" stopColor="#9aa3b2" />
          <stop offset="46%" stopColor="#464d59" />
          <stop offset="76%" stopColor="#1c2026" />
          <stop offset="100%" stopColor="#0b0d10" />
        </linearGradient>

        {/* Ribbed highlight metal gradient */}
        <linearGradient id={`${idPrefix}-rib`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2c313a" />
          <stop offset="26%" stopColor="#c5cedb" />
          <stop offset="52%" stopColor="#545c6a" />
          <stop offset="100%" stopColor="#12151a" />
        </linearGradient>

        {/* Aged bronze collar ring where spindle meets the parchment roll */}
        <linearGradient id={`${idPrefix}-brass`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#46331b" />
          <stop offset="24%" stopColor="#d5b377" />
          <stop offset="36%" stopColor="#f8e3b4" />
          <stop offset="64%" stopColor="#9c7842" />
          <stop offset="100%" stopColor="#2c1d0d" />
        </linearGradient>
      </defs>

      {/* Deep occlusion collar entering the rolled parchment hollow */}
      <rect
        x="45"
        y="12"
        width="9"
        height="40"
        rx="2"
        fill="#140d06"
        opacity="0.88"
      />

      {/* Turned brass collar flange */}
      <rect
        x="40"
        y="8"
        width="7"
        height="48"
        rx="3"
        fill={`url(#${idPrefix}-brass)`}
        stroke="#22160a"
        strokeWidth="0.8"
      />

      {/* Recessed dark steel neck */}
      <rect
        x="31"
        y="19"
        width="10"
        height="26"
        rx="2"
        fill={`url(#${idPrefix}-steel)`}
      />

      {/* Fluted conical finial body */}
      <path
        d="M 8 27 C 13 20, 22 14, 31 14 L 31 50 C 22 50, 13 44, 8 37 Z"
        fill={`url(#${idPrefix}-steel)`}
        stroke="#101318"
        strokeWidth="0.8"
      />

      {/* Architectural fluted ribs */}
      <rect
        x="27"
        y="12"
        width="4.5"
        height="40"
        rx="2"
        fill={`url(#${idPrefix}-rib)`}
      />
      <rect
        x="20"
        y="15.5"
        width="4"
        height="33"
        rx="1.8"
        fill={`url(#${idPrefix}-rib)`}
      />
      <rect
        x="13.5"
        y="19.5"
        width="3.5"
        height="25"
        rx="1.6"
        fill={`url(#${idPrefix}-rib)`}
      />

      {/* Rounded terminal tip cap with upper-left specular glint */}
      <ellipse
        cx="8"
        cy="32"
        rx="5.5"
        ry="7.5"
        fill={`url(#${idPrefix}-rib)`}
        stroke="#0e1015"
        strokeWidth="0.8"
      />
      <ellipse
        cx="6.8"
        cy="29.5"
        rx="2.2"
        ry="1.6"
        fill="#ffffff"
        opacity="0.55"
      />
    </svg>
  );
}

/**
 * Embossed oxblood-crimson wax intelligence seal affixed to the ribbon band.
 */
function WaxSealMedallion() {
  return (
    <svg
      viewBox="0 0 44 44"
      aria-hidden="true"
      className="h-8 w-8 sm:h-10 sm:w-10 shrink-0 drop-shadow-[0_4px_6px_rgba(0,0,0,0.68)]"
    >
      <defs>
        <radialGradient id="kgb-wax-outer" cx="32%" cy="28%" r="70%">
          <stop offset="0%" stopColor="#3a2e1e" />
          <stop offset="45%" stopColor="#2a2016" />
          <stop offset="82%" stopColor="#1a120c" />
          <stop offset="100%" stopColor="#0f0a06" />
        </radialGradient>
        <radialGradient id="kgb-wax-inner" cx="65%" cy="68%" r="68%">
          <stop offset="0%" stopColor="#302618" />
          <stop offset="65%" stopColor="#221a10" />
          <stop offset="100%" stopColor="#161008" />
        </radialGradient>
      </defs>

      {/* Organic pressed wax outer rim — dark charcoal/bronze */}
      <path
        d="M22 2.5 C27.5 2, 32 4.8, 36.2 8.2 C40.1 11.4, 42 16.5, 41.4 22 C40.9 27.6, 39.4 33, 35.4 36.6 C31.4 40.2, 26.8 41.8, 21.6 41.4 C16.2 41, 10.8 39.5, 7.2 35.5 C3.6 31.5, 2.2 26.8, 2.6 21.5 C3 16.1, 4.9 10.7, 9 7.2 C13.1 3.7, 17.2 3, 22 2.5 Z"
        fill="url(#kgb-wax-outer)"
        stroke="#140e08"
        strokeWidth="0.9"
      />

      {/* Stamped inner recess */}
      <circle
        cx="22"
        cy="22"
        r="13.2"
        fill="url(#kgb-wax-inner)"
        stroke="rgba(16, 185, 129, 0.25)"
        strokeOpacity="0.5"
        strokeWidth="1"
      />

      {/* Embossed 8-point intelligence compass star & emerald ring */}
      <circle
        cx="22"
        cy="22"
        r="10.4"
        fill="none"
        stroke="rgba(16, 185, 129, 0.45)"
        strokeOpacity="0.55"
        strokeWidth="0.75"
        strokeDasharray="2 1.5"
      />
      <path
        d="M22 12.5 L24.1 19.9 L31.5 22 L24.1 24.1 L22 31.5 L19.9 24.1 L12.5 22 L19.9 19.9 Z"
        fill="#eae2d0"
        fillOpacity="0.7"
      />
      <circle cx="22" cy="22" r="2.1" fill="#1a120c" />
    </svg>
  );
}

/**
 * Corner geometric rune / registration mark inside the emerald border.
 */
function RuneCorner({ position }: { position: "tl" | "tr" | "bl" | "br" }) {
  const posClass = {
    tl: "top-2 left-2",
    tr: "top-2 right-2 rotate-90",
    br: "bottom-2 right-2 rotate-180",
    bl: "bottom-2 left-2 -rotate-90",
  }[position];

  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={`pointer-events-none absolute h-4 w-4 text-emerald-700/45 ${posClass}`}
    >
      <path
        d="M2 14 V2 H14 M6 6 L11 11"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="13" cy="13" r="1.6" fill="currentColor" />
    </svg>
  );
}

/**
 * Interactive click-to-unfold 3D CSS/SVG parchment scroll for the
 * "Create MiniKGB Yourself" tutorial section.
 */
export function MiniKgbSection() {
  const [isOpen, setIsOpen] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (isOpen || e.pointerType !== "mouse") return;
      const el = scrollRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.setProperty("--tilt-x", `${(nx * 2.4).toFixed(2)}deg`);
      el.style.setProperty("--tilt-y", `${(-ny * 2.2).toFixed(2)}deg`);
    },
    [isOpen]
  );

  const handlePointerLeave = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  }, []);

  return (
    <section
      id="create-minikgb"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#040405] py-24 lg:py-32"
    >
      <GridBackground tone="neutral" size={64} withSpotlight />

      <div className="relative mx-auto max-w-5xl px-3 sm:px-6 lg:px-8">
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

        {/* Interactive 3D Parchment Scroll */}
        <div
          ref={scrollRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className={`mini-kgb-scroll mt-12 ${isOpen ? "is-open" : ""}`}
        >
          <div className="scroll-parallax-stage relative">
            <div className="scroll-ambient-shadow" aria-hidden="true" />

            {/* Top Rolled-Parchment Trigger (No separate button underneath) */}
            <button
              type="button"
              className="scroll-trigger group block w-full cursor-pointer rounded-xl focus-visible:outline-2 focus-visible:outline-emerald-400 focus-visible:outline-offset-8"
              aria-expanded={isOpen}
              aria-controls="mini-kgb-scroll-content"
              aria-label={
                isOpen ? "Roll up the MiniKGB guide" : "Unfold the MiniKGB guide"
              }
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <span className="scroll-top-assembly" aria-hidden="true">
                <SpindleFinial side="left" variant="top" />

                <span className="scroll-roller__body">
                  {/* Spiral coiled paper layers visible at both cylinder ends */}
                  <span className="scroll-roller__spiral scroll-roller__spiral--left" />
                  <span className="scroll-roller__spiral scroll-roller__spiral--right" />

                  {/* Deckled outer paper overlap seam */}
                  <span className="scroll-roller__seam" />

                  {/* Occasional subtle light reflection sweep */}
                  <span className="scroll-roller__sheen" />

                  {/* Vertical ribbon wrap */}
                  <span className="scroll-ribbon" />

                  {/* Hover/focus emerald rim glow */}
                  <span className="scroll-roller__rim-glow" />

                  {/* Integrated Wax Seal + Sonar Interaction Nameplate */}
                  <span className="pointer-events-none absolute inset-0 flex items-center justify-center px-2">
                    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 max-w-full">
                      <WaxSealMedallion />

                      <span className="scroll-seal inline-flex items-center gap-2 rounded-full px-3 py-1 sm:px-4 sm:py-1.5 font-mono text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#f3e7ce]">
                        <span className="scroll-seal__glow" />
                        <span className="scroll-pulse" />

                        {isOpen ? (
                          <>
                            <span className="hidden sm:inline">
                              MINIKGB // DOSSIER OPEN · CLICK TO ROLL UP
                            </span>
                            <span className="sm:hidden">
                              DOSSIER OPEN · ROLL UP
                            </span>
                            <span className="text-emerald-300 leading-none">
                              ↑
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="hidden sm:inline">
                              MINIKGB // DIY DOSSIER · CLICK TO UNFOLD
                            </span>
                            <span className="sm:hidden">
                              MINIKGB · CLICK TO UNFOLD
                            </span>
                            <span className="scroll-cue-arrow text-emerald-300 leading-none">
                              ↓
                            </span>
                          </>
                        )}
                      </span>
                    </span>
                  </span>
                </span>

                <SpindleFinial side="right" variant="top" />
              </span>
            </button>

            {/* Expanding Grid Wrapper (0fr -> 1fr) */}
            <div
              id="mini-kgb-scroll-content"
              className="scroll-reveal"
              aria-hidden={!isOpen}
              inert={!isOpen}
            >
              <div className="scroll-reveal-inner">
                <div className="scroll-unroll-mask">
                  <div className="scroll-paper-stage">
                    <div className="scroll-paper-shadow">
                      {/* Hanging Draped Parchment Sheet */}
                      <article className="scroll-paper px-4 pt-9 pb-10 sm:px-9 sm:pt-12 sm:pb-12 lg:px-12 lg:pt-14 lg:pb-14 text-[#1c1610]">
                        <div
                          className="scroll-paper__creases"
                          aria-hidden="true"
                        />
                        <div
                          className="scroll-paper__sweep"
                          aria-hidden="true"
                        />

                        {/* Faint geometric compass seal watermark */}
                        <svg
                          viewBox="0 0 200 200"
                          aria-hidden="true"
                          className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-72 w-72 sm:h-96 sm:w-96 text-emerald-900/[0.045]"
                        >
                          <circle
                            cx="100"
                            cy="100"
                            r="86"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeDasharray="6 4"
                          />
                          <circle
                            cx="100"
                            cy="100"
                            r="64"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1"
                          />
                          <path
                            d="M100 18 L112 88 L182 100 L112 112 L100 182 L88 112 L18 100 L88 88 Z"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.2"
                          />
                        </svg>

                        {/* Restrained Emerald Rune / Intelligence Double Frame */}
                        <div className="scroll-rune-frame relative px-4 py-6 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
                          <RuneCorner position="tl" />
                          <RuneCorner position="tr" />
                          <RuneCorner position="bl" />
                          <RuneCorner position="br" />

                          {/* Parchment Document Header */}
                          <header className="border-b border-[#7c6138]/30 pb-6">
                            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#5e4827]">
                              Architecture Blueprint · 10 Steps
                            </p>
                            <h3 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#16110b]">
                              {MINI_KGB_META.scrollHeading}
                            </h3>
                          </header>

                          {/* 10 Tutorial Steps */}
                          <ol className="divide-y divide-[#7c6138]/25">
                            {MINI_KGB_STEPS.map((step) => (
                              <li
                                key={step.number}
                                className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:gap-6 sm:py-6"
                              >
                                <span className="font-mono text-2xl sm:text-3xl font-bold tracking-tight text-[#6a5029] shrink-0 sm:w-14">
                                  {step.number}
                                </span>
                                <div className="min-w-0 flex-1">
                                  <h4 className="text-base sm:text-lg font-bold text-[#14100a]">
                                    {step.title}
                                  </h4>
                                  <p className="mt-1 text-sm sm:text-base leading-relaxed text-[#2b2319]">
                                    {step.description}
                                  </p>
                                </div>
                              </li>
                            ))}
                          </ol>

                          {/* Closing Statement */}
                          <footer className="mt-4 rounded-xl border border-[#7c6138]/35 bg-[#e5d7b8]/75 p-5 sm:p-6">
                            <p className="text-sm sm:text-base leading-relaxed text-[#1d1710]">
                              <strong className="font-bold text-[#120e09]">
                                {MINI_KGB_META.closingLead}
                              </strong>{" "}
                              {MINI_KGB_META.closingBody}
                            </p>
                            <p className="mt-2.5 font-mono text-xs italic text-[#513f22]">
                              {MINI_KGB_META.closingDisclaimer}
                            </p>

                            <div className="mt-5 flex justify-end border-t border-[#7c6138]/25 pt-4">
                              <button
                                type="button"
                                onClick={() => setIsOpen(false)}
                                className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#5c462a]/50 bg-[#6e542a]/70 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#f3e7ce] transition-colors hover:bg-[#8a6d3b]/80 hover:border-[#5c462a]/80"
                              >
                                <span>Roll up the guide</span>
                                <span aria-hidden="true">↑</span>
                              </button>
                            </div>
                          </footer>
                        </div>

                        {/* Curled Bottom-Right Parchment Corner Flap */}
                        <svg
                          viewBox="0 0 68 54"
                          aria-hidden="true"
                          className="pointer-events-none absolute right-1 bottom-0 h-11 w-14 sm:h-13 sm:w-16"
                        >
                          <defs>
                            <linearGradient
                              id="kgb-corner-curl"
                              x1="0"
                              y1="0"
                              x2="1"
                              y2="1"
                            >
                              <stop offset="0%" stopColor="#fdfbf7" />
                              <stop offset="45%" stopColor="#eae6da" />
                              <stop offset="85%" stopColor="#c9c2b4" />
                              <stop offset="100%" stopColor="#9d9486" />
                            </linearGradient>
                          </defs>
                          {/* Cast shadow under the lifted curl */}
                          <path
                            d="M 14 54 Q 42 48, 68 16 L 68 54 Z"
                            fill="rgba(28, 17, 6, 0.34)"
                          />
                          {/* Curled underside of the parchment */}
                          <path
                            d="M 20 54 C 36 44, 48 32, 68 12 C 56 18, 40 22, 26 20 C 30 33, 28 44, 20 54 Z"
                            fill="url(#kgb-corner-curl)"
                            stroke="#8e8678"
                            strokeOpacity="0.45"
                            strokeWidth="0.8"
                          />
                        </svg>
                      </article>
                    </div>

                    {/* Lower Weighted Rod with Matching Fluted Spindle Finials */}
                    <div className="scroll-bottom-assembly" aria-hidden="true">
                      <SpindleFinial side="left" variant="bottom" />
                      <div className="scroll-bottom-roller__body" />
                      <SpindleFinial side="right" variant="bottom" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
