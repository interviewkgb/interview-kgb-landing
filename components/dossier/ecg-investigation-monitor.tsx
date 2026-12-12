"use client";

import { useEffect, useId, useState } from "react";
import type { InvestigationStage } from "@/data/dossier";
import "./ecg-investigation-monitor.css";

export interface EcgInvestigationMonitorProps {
  stages: InvestigationStage[];
  activeIndex: number;
  company: string;
  role: string;
  onSkip: () => void;
}

/**
 * Progressive left-to-right reveal widths (out of 1200 viewBox units) mapped
 * directly to activeIndex (0..9):
 * - Stage 01 (idx 0): short initial dotted baseline (0..135)
 * - Stage 02 (idx 1): baseline extends + first P-wave & QRS (..295)
 * - Stage 03 (idx 2): second normal grey heartbeat (..495)
 * - Stage 04 (idx 3): critical red discovery spike drawn (..655)
 * - Stages 05-09 (idx 4..8): subsequent grey heartbeats revealed (..1085)
 * - Stage 10 (idx 9): final baseline completes (1200)
 */
const STAGE_REVEAL_X = [135, 295, 495, 655, 765, 865, 960, 1045, 1125, 1200];

/** Normal grey ECG segments before (0..520) and after (630..1200) the red spike. */
const ECG_GREY_BEFORE = [
  "M 0 96",
  "H 150",
  // Heartbeat 1 (normal grey: P-wave, QRS, T-wave)
  "Q 162 86 174 96",
  "H 186",
  "L 194 103 L 206 36 L 218 136 L 228 96",
  "H 244",
  "Q 258 82 272 96",
  "H 346",
  // Heartbeat 2 (normal grey: P-wave, QRS, T-wave)
  "Q 358 87 370 96",
  "H 382",
  "L 390 102 L 402 42 L 414 132 L 424 96",
  "H 440",
  "Q 454 83 468 96",
  "H 520",
].join(" ");

/** Critical blood-red discovery spike segment (520..630), taller than normal peaks. */
const ECG_DISCOVERY_SPIKE = [
  "M 520 96",
  "H 536",
  "Q 546 84 556 96",
  "H 564",
  "L 572 108 L 584 10 L 598 164 L 610 96",
  "H 630",
].join(" ");

/** Normal grey ECG segments after the discovery spike (630..1200). */
const ECG_GREY_AFTER = [
  "M 630 96",
  "Q 644 82 658 96",
  "H 736",
  // Heartbeat 4 (normal grey)
  "Q 748 87 760 96",
  "H 772",
  "L 780 102 L 792 40 L 804 134 L 814 96",
  "H 830",
  "Q 844 83 858 96",
  "H 948",
  // Heartbeat 5 (normal grey)
  "Q 960 87 972 96",
  "H 984",
  "L 992 102 L 1004 44 L 1016 130 L 1026 96",
  "H 1042",
  "Q 1056 84 1070 96",
  "H 1200",
].join(" ");

/**
 * Minimal unified forensic ECG monitor.
 * Progressively reveals a fine dotted grey heartbeat from left to right,
 * delaying the blood-red discovery spike and in-frame alert until Stage 04.
 */
export function EcgInvestigationMonitor({
  stages,
  activeIndex,
  onSkip,
}: EcgInvestigationMonitorProps) {
  const clipId = useId();
  const [mounted, setMounted] = useState(false);
  const safeIndex = Math.min(Math.max(0, activeIndex), stages.length - 1);
  const challengeIndex = stages.findIndex((s) => s.highlight === "challenge");
  const challengeFound = challengeIndex !== -1 && safeIndex >= challengeIndex;
  const targetWidth =
    STAGE_REVEAL_X[safeIndex] ??
    Math.round(((safeIndex + 1) / Math.max(1, stages.length)) * 1200);
  const revealScale = mounted ? targetWidth / 1200 : 0.04;

  useEffect(() => {
    const id = window.requestAnimationFrame(() => setMounted(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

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
          className="absolute right-3 top-3 z-10 rounded-md border border-[#222222] bg-[#0A0A0A]/90 px-2.5 py-1 font-mono text-[10px] text-[#929292] opacity-0 transition-opacity hover:border-[#646464] hover:text-[#F3F4F6] focus-visible:opacity-100 group-hover:opacity-100 cursor-pointer"
        >
          Skip →
        </button>

        {/* Reserved discovery area inside the same ECG frame (empty until Stage 04) */}
        <div
          className={`ecg-monitor__discovery ${
            challengeFound ? "ecg-monitor__discovery--visible" : ""
          }`}
          aria-hidden={!challengeFound}
        >
          <div className="inline-flex items-center gap-2.5">
            <span className="discovery-pulse" aria-hidden="true" />
            <span className="font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.16em] text-[#F3F4F6]">
              PUBLIC INTERVIEW CHALLENGE FOUND
            </span>
          </div>
          <p className="mt-1 text-[11px] sm:text-xs text-[#929292]">
            A public coding challenge associated with a Zephyr Cloud engineer
            was discovered in GitHub.
          </p>
        </div>

        {/* Progressive left-to-right dotted ECG waveform */}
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
                  style={{ transform: `scaleX(${revealScale})` }}
                  className="ecg-monitor__reveal-rect"
                />
              </clipPath>
            </defs>

            {/* Very subtle horizontal reference baseline */}
            <line
              x1="0"
              y1="96"
              x2="1200"
              y2="96"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />

            {/* Clipped progressive ECG waveform */}
            <g clipPath={`url(#${clipId})`}>
              <path d={ECG_GREY_BEFORE} className="research-ecg__path" />
              <path d={ECG_DISCOVERY_SPIKE} className="research-ecg__spike" />
              <path d={ECG_GREY_AFTER} className="research-ecg__path" />
            </g>
          </svg>

          {/* Pulsing red marker above the critical spike apex (x=584/1200 = 48.67%) */}
          <div
            aria-hidden="true"
            className={`ecg-monitor__apex-marker ${
              challengeFound ? "ecg-monitor__apex-marker--visible" : ""
            }`}
            style={{ left: "48.67%", top: "10%" }}
          >
            <span className="discovery-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
}
