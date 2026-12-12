"use client";

import { useEffect, useId, useState } from "react";
import type { ResearchFinding } from "@/data/dossier";
import "./ecg-investigation-monitor.css";

export interface EcgTimelineFrame {
  kind: "init" | "travel" | "hold" | "finish";
  findingIndex: number;
  targetX: number;
  durationMs: number;
}

export interface EcgInvestigationMonitorProps {
  findings: ResearchFinding[];
  timelineFrame: EcgTimelineFrame;
  revealedCount: number;
  reducedMotion?: boolean;
  onSkip: () => void;
}

/**
 * Six-heartbeat medical ECG waveform across viewBox="0 0 1200 180" (baseline y=102).
 * - Heartbeat 01 (grey): apexX=165
 * - Heartbeat 02 (RED critical discovery): apexX=355 (taller peak y=12, trough y=166)
 * - Heartbeat 03 (grey): apexX=545
 * - Heartbeat 04 (grey): apexX=725
 * - Heartbeat 05 (grey): apexX=900
 * - Heartbeat 06 (grey): apexX=1075
 */
const ECG_GREY_BEFORE_RED = [
  "M 0 102",
  "H 112",
  // Heartbeat 01 — Deployment Architecture
  "Q 122 93 132 102",
  "H 144",
  "L 152 109 L 165 44 L 178 136 L 188 102",
  "H 202",
  "Q 214 89 226 102",
  "H 295",
].join(" ");

const ECG_CRITICAL_SECOND_SPIKE = [
  "M 295 102",
  "H 306",
  // Heartbeat 02 — Public Interview Challenge Found (ONLY red heartbeat)
  "Q 316 90 326 102",
  "H 334",
  "L 343 114 L 355 12 L 369 166 L 382 102",
  "H 396",
  "Q 409 86 422 102",
  "H 426",
].join(" ");

const ECG_GREY_AFTER_RED = [
  "M 426 102",
  "H 492",
  // Heartbeat 03 — Module Federation
  "Q 502 93 512 102",
  "H 524",
  "L 532 109 L 545 46 L 558 134 L 568 102",
  "H 582",
  "Q 594 89 606 102",
  "H 672",
  // Heartbeat 04 — Bundler Ecosystem
  "Q 682 93 692 102",
  "H 704",
  "L 712 109 L 725 42 L 738 136 L 748 102",
  "H 762",
  "Q 774 89 786 102",
  "H 848",
  // Heartbeat 05 — Release Management
  "Q 858 93 868 102",
  "H 880",
  "L 888 109 L 900 46 L 913 134 L 923 102",
  "H 937",
  "Q 949 89 961 102",
  "H 1022",
  // Heartbeat 06 — Agentic Engineering
  "Q 1032 93 1042 102",
  "H 1054",
  "L 1062 109 L 1075 44 L 1088 135 L 1098 102",
  "H 1112",
  "Q 1124 89 1136 102",
  "H 1200",
].join(" ");

/**
 * Minimal unified forensic ECG monitor.
 * Fast-scans between heartbeats, draws each heartbeat progressively from left
 * to right, and anchors each discovery directly above its QRS spike apex.
 */
export function EcgInvestigationMonitor({
  findings,
  timelineFrame,
  revealedCount,
  reducedMotion = false,
  onSkip,
}: EcgInvestigationMonitorProps) {
  const clipId = useId();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const revealScale = reducedMotion
    ? 1
    : mounted
      ? timelineFrame.targetX / 1200
      : 0.015;

  const isHoldingFinding =
    !reducedMotion &&
    timelineFrame.kind === "hold" &&
    timelineFrame.findingIndex >= 0 &&
    timelineFrame.findingIndex < findings.length;

  const activeFinding =
    timelineFrame.findingIndex >= 0 &&
    timelineFrame.findingIndex < findings.length
      ? findings[timelineFrame.findingIndex]
      : null;

  const activeApexPct = activeFinding
    ? (activeFinding.apexX / 1200) * 100
    : 13.75;
  const isCriticalActive = activeFinding?.color === "critical";

  // Smooth clip transition only during movement frames (init, travel, finish)
  const clipTransition =
    reducedMotion || timelineFrame.kind === "hold"
      ? "none"
      : `transform ${timelineFrame.durationMs}ms ${
          timelineFrame.kind === "travel"
            ? "cubic-bezier(0.25, 0.1, 0.25, 1)"
            : "linear"
        }`;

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
          {/* Anchored finding callout directly above the active heartbeat (normal motion) */}
          {!reducedMotion && (
            <div className="ecg-monitor__callout-band">
              {activeFinding && (
                <>
                  <div
                    className={`ecg-monitor__callout ${
                      isHoldingFinding ? "ecg-monitor__callout--visible" : ""
                    } ${
                      isCriticalActive ? "ecg-monitor__callout--critical" : ""
                    }`}
                    style={{
                      left: `clamp(0px, calc(${activeApexPct.toFixed(2)}% - 175px), calc(100% - 350px))`,
                    }}
                    aria-hidden={!isHoldingFinding}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                          isCriticalActive
                            ? "text-[#C83243]"
                            : "text-[#A1A1AA]"
                        }`}
                      >
                        FINDING {activeFinding.number} ·{" "}
                        {activeFinding.category}
                      </span>
                      <a
                        href={activeFinding.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-mono text-[10px] text-[#929292] underline underline-offset-2 transition-colors hover:text-[#F3F4F6]"
                      >
                        {activeFinding.sourceLabel} ↗
                      </a>
                    </div>

                    <div className="mt-1.5 flex items-center gap-2">
                      {isCriticalActive && (
                        <span className="discovery-pulse" aria-hidden="true" />
                      )}
                      <p className="text-xs sm:text-[13px] font-bold tracking-tight text-[#F3F4F6]">
                        {activeFinding.title}
                      </p>
                    </div>

                    <p className="mt-1 text-[11px] leading-relaxed text-[#929292]">
                      {activeFinding.summary}
                    </p>

                    {activeFinding.ownerName && activeFinding.ownerUrl && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-[#A1A1AA]">
                        <a
                          href={activeFinding.ownerUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#F3F4F6] underline underline-offset-2 hover:text-[#C83243] transition-colors"
                        >
                          {activeFinding.ownerName} ↗
                        </a>
                        {activeFinding.ownerRole && (
                          <span className="text-[#646464]">
                            · {activeFinding.ownerRole}
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Vertical hairline connector anchored directly at apexX */}
                  <span
                    aria-hidden="true"
                    className={`ecg-monitor__stem ${
                      isHoldingFinding ? "ecg-monitor__stem--visible" : ""
                    } ${
                      isCriticalActive
                        ? "ecg-monitor__stem--critical"
                        : "ecg-monitor__stem--neutral"
                    }`}
                    style={{ left: `${activeApexPct.toFixed(2)}%` }}
                  />
                </>
              )}
            </div>
          )}

          {/* Progressive left-to-right 6-heartbeat SVG */}
          <div className="ecg-monitor__wave-wrap">
            <svg
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="research-ecg"
              aria-hidden="true"
            >
              <defs>
                <clipPath id={clipId}>
                  <rect
                    x="0"
                    y="0"
                    width="1200"
                    height="180"
                    style={{
                      transform: `scaleX(${revealScale})`,
                      transition: clipTransition,
                    }}
                    className="ecg-monitor__reveal-rect"
                  />
                </clipPath>
              </defs>

              {/* Subtle horizontal reference baseline */}
              <line
                x1="0"
                y1="102"
                x2="1200"
                y2="102"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />

              {/* Progressively revealed ECG segments */}
              <g clipPath={`url(#${clipId})`}>
                <path
                  d={ECG_GREY_BEFORE_RED}
                  className="research-ecg__path"
                />
                <path
                  d={ECG_CRITICAL_SECOND_SPIKE}
                  className="research-ecg__spike"
                />
                <path
                  d={ECG_GREY_AFTER_RED}
                  className="research-ecg__path"
                />
              </g>
            </svg>

            {/* Apex markers pinned directly above each revealed heartbeat */}
            {findings.map((finding, idx) => {
              const isRevealed = reducedMotion || idx < revealedCount;
              const isCritical = finding.color === "critical";
              const leftPct = (finding.apexX / 1200) * 100;
              const topPct = isCritical ? 6.5 : 23;

              return (
                <div
                  key={finding.id}
                  aria-hidden="true"
                  className={`ecg-monitor__apex-dot ${
                    isRevealed ? "ecg-monitor__apex-dot--visible" : ""
                  }`}
                  style={{
                    left: `${leftPct.toFixed(2)}%`,
                    top: `${topPct}%`,
                  }}
                >
                  {isCritical ? (
                    <span className="discovery-pulse" />
                  ) : (
                    <span className="ecg-monitor__neutral-dot" />
                  )}
                </div>
              );
            })}
          </div>

          {/* Reduced-motion static readable layout of all 6 findings */}
          {reducedMotion && (
            <div className="mt-4 space-y-3">
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {findings.map((finding) => {
                  const isCritical = finding.color === "critical";
                  return (
                    <div
                      key={finding.id}
                      className={`rounded-lg border p-3 text-xs ${
                        isCritical
                          ? "border-[#C83243]/55 bg-[#16080B]"
                          : "border-[#222222] bg-[#0A0A0A]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${
                            isCritical ? "text-[#C83243]" : "text-[#A1A1AA]"
                          }`}
                        >
                          {finding.number} · {finding.category}
                        </span>
                        <a
                          href={finding.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-mono text-[10px] text-[#929292] underline hover:text-[#F3F4F6]"
                        >
                          {finding.sourceLabel} ↗
                        </a>
                      </div>
                      <p className="mt-1 font-semibold text-[#F3F4F6]">
                        {finding.title}
                      </p>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#929292]">
                        {finding.summary}
                      </p>
                    </div>
                  );
                })}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onSkip}
                  className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-black hover:bg-neutral-200 transition-colors cursor-pointer"
                >
                  Open Intelligence Briefing →
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
