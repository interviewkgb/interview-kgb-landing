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
const VIEWBOX_HEIGHT = 260;

/**
 * Six varied-height medical ECG heartbeats across viewBox="0 0 1200 260" (baseline y=190).
 * Alternating short & tall peaks place every apex dot and phrase naturally at
 * distinct heights so none overlap while staying anchored directly to their spike:
 * - HB 01 (grey, small-med):   apex (155, 132)
 * - HB 02 (RED, tallest peak): apex (350, 56)
 * - HB 03 (grey, compact):     apex (545, 142)
 * - HB 04 (grey, tall):        apex (725, 86)
 * - HB 05 (grey, compact):     apex (900, 144)
 * - HB 06 (grey, tall):        apex (1070, 88)
 */
const ECG_GREY_BEFORE_RED = [
  "M 0 190",
  "H 106",
  "Q 116 182 126 190",
  "H 136",
  "L 144 196 L 155 132 L 166 216 L 176 190",
  "H 190",
  "Q 202 180 214 190",
  "H 288",
].join(" ");

const ECG_CRITICAL_SECOND_SPIKE = [
  "M 288 190",
  "H 300",
  "Q 310 179 320 190",
  "H 329",
  "L 338 202 L 350 56 L 364 246 L 376 190",
  "H 390",
  "Q 403 176 416 190",
  "H 424",
].join(" ");

const ECG_GREY_AFTER_RED = [
  "M 424 190",
  "H 496",
  // HB 03 — compact grey peak (545, 142)
  "Q 506 183 516 190",
  "H 526",
  "L 534 195 L 545 142 L 556 212 L 566 190",
  "H 580",
  "Q 592 181 604 190",
  "H 672",
  // HB 04 — tall grey peak (725, 86)
  "Q 682 181 692 190",
  "H 703",
  "L 712 198 L 725 86 L 738 228 L 748 190",
  "H 762",
  "Q 774 179 786 190",
  "H 852",
  // HB 05 — compact grey peak (900, 144)
  "Q 862 183 872 190",
  "H 882",
  "L 890 195 L 900 144 L 911 212 L 921 190",
  "H 935",
  "Q 947 181 959 190",
  "H 1018",
  // HB 06 — tall grey peak (1070, 88)
  "Q 1028 181 1038 190",
  "H 1049",
  "L 1058 198 L 1070 88 L 1083 226 L 1094 190",
  "H 1108",
  "Q 1120 179 1132 190",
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

          {/* Unified 1200x260 ECG Canvas + Apex Dots + Height-Staggered Phrases */}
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
                y1="190"
                x2={VIEWBOX_WIDTH}
                y2="190"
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
                      {isCritical && finding.secondaryLabel && (
                        <span className="font-mono text-[9.5px] text-[#C83243]">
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
