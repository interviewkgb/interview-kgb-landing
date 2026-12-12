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
const VIEWBOX_HEIGHT = 276;

/**
 * Six natural-amplitude medical ECG heartbeats across viewBox="0 0 1200 276" (baseline y=228).
 * Balanced 3-tier peak heights (medium / high / compact) keep the waveform looking
 * like an authentic ECG monitor while keeping 2-line balanced phrases cleanly separated
 * from neighboring pills and vertical QRS dotted lines:
 * - HB 01 (grey, medium):      apex (120, 126)
 * - HB 02 (RED, tallest peak): apex (320, 66)
 * - HB 03 (grey, compact):     apex (515, 178)
 * - HB 04 (grey, medium):      apex (705, 124)
 * - HB 05 (grey, tall):        apex (895, 74)
 * - HB 06 (grey, compact):     apex (1085, 176)
 */
const ECG_GREY_BEFORE_RED = [
  "M 0 228",
  "H 72",
  "Q 82 221 92 228",
  "H 102",
  "L 110 234 L 120 126 L 131 250 L 141 228",
  "H 155",
  "Q 167 219 179 228",
  "H 258",
].join(" ");

const ECG_CRITICAL_SECOND_SPIKE = [
  "M 258 228",
  "H 270",
  "Q 280 218 290 228",
  "H 299",
  "L 308 240 L 320 66 L 334 268 L 346 228",
  "H 360",
  "Q 373 215 386 228",
  "H 396",
].join(" ");

const ECG_GREY_AFTER_RED = [
  "M 396 228",
  "H 468",
  // HB 03 — compact grey peak (515, 178)
  "Q 478 222 488 228",
  "H 497",
  "L 504 233 L 515 178 L 525 243 L 535 228",
  "H 549",
  "Q 561 220 573 228",
  "H 654",
  // HB 04 — medium grey peak (705, 124)
  "Q 664 221 674 228",
  "H 685",
  "L 694 234 L 705 124 L 716 250 L 726 228",
  "H 740",
  "Q 752 219 764 228",
  "H 841",
  // HB 05 — tall grey peak (895, 74)
  "Q 851 219 861 228",
  "H 873",
  "L 883 238 L 895 74 L 908 264 L 920 228",
  "H 934",
  "Q 946 217 958 228",
  "H 1036",
  // HB 06 — compact grey peak (1085, 176)
  "Q 1046 222 1056 228",
  "H 1066",
  "L 1074 233 L 1085 176 L 1095 244 L 1105 228",
  "H 1120",
  "Q 1132 220 1144 228",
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
  const isSequenceComplete = effectiveRevealed >= findings.length;
  const isCriticalIntercepted = effectiveRevealed >= 2;

  return (
    <div
      className="ecg-monitor group p-4 sm:p-6"
      role="status"
      aria-live="polite"
    >
      <div className="ecg-monitor__frame">
        <div aria-hidden="true" className="ecg-monitor__grid" />
        <div aria-hidden="true" className="ecg-monitor__vignette" />

        {/* Subtle top-left live scanner status mirroring top-right Skip */}
        <div className="pointer-events-none absolute left-4 top-3 z-20 flex items-center gap-2 font-mono text-[10px] tracking-[0.12em]">
          <span className="relative inline-flex h-2 w-2 shrink-0">
            <span
              aria-hidden="true"
              className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 motion-reduce:animate-none ${
                isCriticalIntercepted ? "bg-[#C83243]" : "bg-emerald-400"
              }`}
            />
            <span
              aria-hidden="true"
              className={`relative inline-flex h-2 w-2 rounded-full ${
                isCriticalIntercepted
                  ? "bg-[#C83243] shadow-[0_0_8px_rgba(200,50,67,0.85)]"
                  : "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
              }`}
            />
          </span>
          <span
            className={
              isCriticalIntercepted
                ? "font-semibold text-[#F48B96]"
                : "text-neutral-400"
            }
          >
            {isCriticalIntercepted
              ? "CRITICAL SIGNAL INTERCEPTED"
              : "SCANNING PUBLIC SIGNALS · ZEPHYR CLOUD"}
          </span>
        </div>

        {/* Unobtrusive hover/focus-only skip control */}
        <button
          type="button"
          onClick={onSkip}
          className="absolute right-3 top-2.5 z-20 rounded-md border border-[#222222] bg-[#0A0A0A]/90 px-2.5 py-1 font-mono text-[10px] text-[#929292] opacity-0 transition-opacity hover:border-[#646464] hover:text-[#F3F4F6] focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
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

          {/* Unified 1200x276 ECG Canvas + Apex Dots + Height-Staggered Phrases */}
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
                y1="228"
                x2={VIEWBOX_WIDTH}
                y2="228"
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
              const focusClass = !isRevealed
                ? ""
                : isCritical
                  ? "ecg-monitor__phrase--critical"
                  : isSequenceComplete
                    ? "ecg-monitor__phrase--settled"
                    : idx === effectiveRevealed - 1
                      ? "ecg-monitor__phrase--active"
                      : "ecg-monitor__phrase--dimmed";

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
                    } ${focusClass}`}
                    style={{
                      left: `${leftPct.toFixed(2)}%`,
                      bottom: `calc(${bottomFromApexPct.toFixed(2)}% + 12px)`,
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
