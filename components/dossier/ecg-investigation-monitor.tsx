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

const TOTAL_DURATION_MS = 10225;
const VIEWBOX_WIDTH = 1200;
const VIEWBOX_HEIGHT = 216;

/**
 * Six compact, low-amplitude medical ECG heartbeats across viewBox="0 0 1200 216" (baseline y=178).
 * Tightly packed 3-tier peak heights keep labels close together while preventing overlaps:
 * - HB 01 (grey, medium):      apex (120, 104)
 * - HB 02 (RED, tallest peak): apex (320, 58)
 * - HB 03 (grey, compact):     apex (515, 144)
 * - HB 04 (grey, medium):      apex (705, 104)
 * - HB 05 (grey, tall):        apex (895, 64)
 * - HB 06 (grey, compact):     apex (1085, 142)
 */
const ECG_GREY_BEFORE_RED = [
  "M 0 178",
  "H 72",
  "Q 82 172 92 178",
  "H 102",
  "L 110 183 L 120 104 L 131 194 L 141 178",
  "H 155",
  "Q 167 171 179 178",
  "H 258",
].join(" ");

const ECG_CRITICAL_SECOND_SPIKE = [
  "M 258 178",
  "H 270",
  "Q 280 170 290 178",
  "H 299",
  "L 308 187 L 320 58 L 334 208 L 346 178",
  "H 360",
  "Q 373 168 386 178",
  "H 396",
].join(" ");

const ECG_GREY_AFTER_RED = [
  "M 396 178",
  "H 468",
  // HB 03 — compact grey peak (515, 144)
  "Q 478 173 488 178",
  "H 497",
  "L 504 182 L 515 144 L 525 189 L 535 178",
  "H 549",
  "Q 561 172 573 178",
  "H 654",
  // HB 04 — medium grey peak (705, 104)
  "Q 664 172 674 178",
  "H 685",
  "L 694 183 L 705 104 L 716 194 L 726 178",
  "H 740",
  "Q 752 171 764 178",
  "H 841",
  // HB 05 — tall grey peak (895, 64)
  "Q 851 171 861 178",
  "H 873",
  "L 883 186 L 895 64 L 908 204 L 920 178",
  "H 934",
  "Q 946 169 958 178",
  "H 1036",
  // HB 06 — compact grey peak (1085, 142)
  "Q 1046 173 1056 178",
  "H 1066",
  "L 1074 182 L 1085 142 L 1095 190 L 1105 178",
  "H 1120",
  "Q 1132 172 1144 178",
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
                      ? "border-accent-brass/45 bg-accent-brass/[0.06] text-[#F3F4F6]"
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

          {/* Unified 1200x216 ECG Canvas + Apex Dots + Tightly Packed Phrases */}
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
                y1="178"
                x2={VIEWBOX_WIDTH}
                y2="178"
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
                      bottom: `calc(${bottomFromApexPct.toFixed(2)}% + 9px)`,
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
