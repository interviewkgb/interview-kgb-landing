"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ResearchFinding } from "@/data/dossier";
import "./ecg-investigation-monitor.css";

export interface EcgInvestigationMonitorProps {
  findings: ResearchFinding[];
  reducedMotion?: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

const TOTAL_DURATION_MS = 22000;
const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 400;

/**
 * Six distinct-height medical ECG heartbeats across viewBox="0 0 1200 400" (baseline y=342).
 * Every heartbeat peaks at a distinct height so each apex dot and wrapped phrase
 * sits directly above its own spike with zero visual overlap:
 * - HB 01 (grey, medium):      apex (135, 188)
 * - HB 02 (RED, tallest peak): apex (330, 66)
 * - HB 03 (grey, low):         apex (525, 290)
 * - HB 04 (grey, medium-high): apex (715, 166)
 * - HB 05 (grey, low-medium):  apex (900, 256)
 * - HB 06 (grey, high):        apex (1070, 88)
 */
const ECG_GREY_BEFORE_RED = [
  "M 0 342",
  "H 86",
  "Q 96 334 106 342",
  "H 116",
  "L 124 350 L 135 188 L 147 366 L 158 342",
  "H 172",
  "Q 184 331 196 342",
  "H 268",
].join(" ");

const ECG_CRITICAL_SECOND_SPIKE = [
  "M 268 342",
  "H 280",
  "Q 290 329 300 342",
  "H 309",
  "L 318 356 L 330 66 L 344 388 L 358 342",
  "H 372",
  "Q 385 326 398 342",
  "H 406",
].join(" ");

const ECG_GREY_AFTER_RED = [
  "M 406 342",
  "H 476",
  // HB 03 — low grey peak (525, 290)
  "Q 486 336 496 342",
  "H 506",
  "L 514 347 L 525 290 L 536 354 L 546 342",
  "H 560",
  "Q 572 335 584 342",
  "H 662",
  // HB 04 — medium-high grey peak (715, 166)
  "Q 672 332 682 342",
  "H 693",
  "L 702 352 L 715 166 L 729 372 L 740 342",
  "H 754",
  "Q 766 330 778 342",
  "H 852",
  // HB 05 — low-medium grey peak (900, 256)
  "Q 862 335 872 342",
  "H 882",
  "L 890 348 L 900 256 L 912 360 L 922 342",
  "H 936",
  "Q 948 333 960 342",
  "H 1015",
  // HB 06 — high grey peak (1070, 88)
  "Q 1025 330 1035 342",
  "H 1046",
  "L 1056 354 L 1070 88 L 1084 384 L 1097 342",
  "H 1112",
  "Q 1124 328 1136 342",
  "H 1200",
].join(" ");

/**
 * Strictly monotonic piecewise interpolation from elapsedMs -> revealX (0..1200).
 * Advances smoothly at 60fps, slightly faster across flat baselines and slightly
 * gentler across QRS peaks — never stopping or freezing.
 */
function computeRevealX(elapsedMs: number, findings: ResearchFinding[]): number {
  if (elapsedMs <= 0) return 0;
  if (elapsedMs >= TOTAL_DURATION_MS) return VIEWBOX_WIDTH;

  const waypoints: Array<{ t: number; x: number }> = [
    { t: 0, x: 0 },
    ...findings.map((f) => ({ t: f.revealAtMs, x: f.revealAtX })),
    { t: TOTAL_DURATION_MS, x: VIEWBOX_WIDTH },
  ];

  for (let i = 0; i < waypoints.length - 1; i++) {
    const a = waypoints[i];
    const b = waypoints[i + 1];
    if (elapsedMs >= a.t && elapsedMs <= b.t) {
      const u = (elapsedMs - a.t) / Math.max(1, b.t - a.t);
      const eased = u + (0.14 * Math.sin(Math.PI * u)) / Math.PI;
      return a.x + (b.x - a.x) * eased;
    }
  }

  return VIEWBOX_WIDTH;
}

/**
 * Continuous 60fps forensic ECG monitor.
 * Reveals the dotted waveform smoothly from left to right via requestAnimationFrame.
 * Each heartbeat has a distinct peak height so its dot and concise phrase sit
 * directly above its apex without overlapping neighboring labels and stay visible
 * until the animation transitions into the Intelligence Dossier.
 */
export function EcgInvestigationMonitor({
  findings,
  reducedMotion = false,
  onComplete,
  onSkip,
}: EcgInvestigationMonitorProps) {
  const clipId = useId();
  const clipRectRef = useRef<SVGRectElement | null>(null);
  const revealedCountRef = useRef(0);
  const onCompleteRef = useRef(onComplete);
  const [revealedCount, setRevealedCount] = useState(
    reducedMotion ? findings.length : 0
  );

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (reducedMotion) {
      clipRectRef.current?.setAttribute("width", String(VIEWBOX_WIDTH));
      revealedCountRef.current = findings.length;
      return;
    }

    revealedCountRef.current = 0;
    clipRectRef.current?.setAttribute("width", "0");

    let rafId = 0;
    let startTime: number | null = null;
    let completed = false;

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = now - startTime;
      const revealX = computeRevealX(elapsed, findings);

      if (clipRectRef.current) {
        clipRectRef.current.setAttribute("width", revealX.toFixed(2));
      }

      // Strictly reveal each finding ONLY after the waveform passes its QRS apex
      let nextRevealed = 0;
      for (let i = 0; i < findings.length; i++) {
        if (revealX >= findings[i].revealAtX) {
          nextRevealed = i + 1;
        }
      }

      if (nextRevealed !== revealedCountRef.current) {
        revealedCountRef.current = nextRevealed;
        setRevealedCount(nextRevealed);
      }

      if (elapsed >= TOTAL_DURATION_MS) {
        if (!completed) {
          completed = true;
          onCompleteRef.current();
        }
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [findings, reducedMotion]);

  const effectiveRevealed = reducedMotion ? findings.length : revealedCount;

  return (
    <div
      className="ecg-monitor group p-4 sm:p-6"
      role="status"
      aria-live="polite"
    >
      <div className="ecg-monitor__frame">
        <div aria-hidden="true" className="ecg-monitor__grid" />
        <div aria-hidden="true" className="ecg-monitor__vignette" />

        {/* Unobtrusive hover/focus-only skip control */}
        <button
          type="button"
          onClick={onSkip}
          className="absolute right-3 top-3 z-20 rounded-md border border-[#222222] bg-[#0A0A0A]/90 px-2.5 py-1 font-mono text-[10px] text-[#929292] opacity-0 transition-opacity hover:border-[#646464] hover:text-[#F3F4F6] focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
        >
          Skip →
        </button>

        <div className="ecg-monitor__stage">
          {/* Mobile compact persistent findings list */}
          <div className="ecg-monitor__mobile-list">
            {findings.slice(0, effectiveRevealed).map((finding) => {
              const isCritical = finding.color === "critical";
              return (
                <div
                  key={finding.id}
                  className={`flex items-center gap-2 rounded-lg border px-3 py-1.5 text-[11px] ${
                    isCritical
                      ? "border-[#C83243]/55 bg-[#18080B] text-[#F3F4F6]"
                      : "border-[#222222] bg-[#0A0A0A] text-[#E5E7EB]"
                  }`}
                >
                  {isCritical ? (
                    <span className="discovery-pulse" aria-hidden="true" />
                  ) : (
                    <span
                      className="ecg-monitor__neutral-dot shrink-0"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={
                      isCritical
                        ? "font-mono text-[10px] font-bold uppercase tracking-[0.1em]"
                        : "font-medium"
                    }
                  >
                    {finding.shortLabel}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Unified 1200x400 ECG Canvas + Apex Dots + Height-Staggered Phrases */}
          <div className="ecg-monitor__canvas">
            <svg
              viewBox={`0 0 ${VIEWBOX_WIDTH} ${VIEWBOX_HEIGHT}`}
              preserveAspectRatio="none"
              className="research-ecg"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={clipId}>
                  <rect
                    ref={clipRectRef}
                    x="0"
                    y="0"
                    width={reducedMotion ? VIEWBOX_WIDTH : 0}
                    height={VIEWBOX_HEIGHT}
                  />
                </clipPath>
              </defs>

              <line
                x1="0"
                y1="342"
                x2={VIEWBOX_WIDTH}
                y2="342"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />

              <g clipPath={`url(#${clipId})`}>
                <path d={ECG_GREY_BEFORE_RED} className="research-ecg__path" />
                <path
                  d={ECG_CRITICAL_SECOND_SPIKE}
                  className="research-ecg__spike"
                />
                <path d={ECG_GREY_AFTER_RED} className="research-ecg__path" />
              </g>
            </svg>

            {/* Point + phrase anchored directly at each heartbeat's own (apexX, apexY) */}
            {findings.map((finding, idx) => {
              const isRevealed = idx < effectiveRevealed;
              const isCritical = finding.color === "critical";
              const leftPct = (finding.apexX / VIEWBOX_WIDTH) * 100;
              const topPct = (finding.apexY / VIEWBOX_HEIGHT) * 100;
              const bottomFromApexPct =
                ((VIEWBOX_HEIGHT - finding.apexY) / VIEWBOX_HEIGHT) * 100;
              const edgeClass =
                idx === 0
                  ? "ecg-monitor__phrase--edge-left"
                  : idx === findings.length - 1
                    ? "ecg-monitor__phrase--edge-right"
                    : "";

              return (
                <div key={finding.id}>
                  {/* Point right on the spike apex */}
                  <div
                    aria-hidden="true"
                    className={`ecg-monitor__apex-dot ${
                      isRevealed ? "ecg-monitor__apex-dot--visible" : ""
                    }`}
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      top: `${topPct.toFixed(2)}%`,
                    }}
                  >
                    {isCritical ? (
                      <span className="discovery-pulse" />
                    ) : (
                      <span className="ecg-monitor__neutral-dot" />
                    )}
                  </div>

                  {/* Minimal phrase directly above the apex point */}
                  <div
                    className={`ecg-monitor__phrase ${edgeClass} ${
                      isRevealed ? "ecg-monitor__phrase--visible" : ""
                    }`}
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      bottom: `calc(${bottomFromApexPct.toFixed(2)}% + 14px)`,
                    }}
                    aria-hidden={!isRevealed}
                  >
                    <div
                      className={`ecg-monitor__phrase-pill ${
                        isCritical ? "ecg-monitor__phrase-pill--critical" : ""
                      }`}
                    >
                      <span
                        className={
                          isCritical
                            ? "font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#F3F4F6]"
                            : "text-[11px] font-medium text-[#E5E7EB]"
                        }
                      >
                        {finding.shortLabel}
                      </span>
                      {finding.secondaryLabel && (
                        <span
                          className={
                            isCritical
                              ? "font-mono text-[9px] font-semibold tracking-[0.06em] text-[#C83243]"
                              : "font-mono text-[8.5px] tracking-[0.06em] text-[#8E8E93]"
                          }
                        >
                          {finding.secondaryLabel}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {reducedMotion && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={onComplete}
                className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer"
              >
                Open Intelligence Briefing →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
