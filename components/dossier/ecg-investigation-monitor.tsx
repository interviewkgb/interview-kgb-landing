"use client";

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
 * Forensic ECG heartbeat monitor for the precomputed Zephyr Cloud demo.
 * Uses a strictly monochromatic palette (#050505 / #0A0A0A / greys) with
 * blood-red (#C83243) reserved exclusively for the Stage 04 discovery event.
 */
export function EcgInvestigationMonitor({
  stages,
  activeIndex,
  company,
  role,
  onSkip,
}: EcgInvestigationMonitorProps) {
  const safeIndex = Math.min(Math.max(0, activeIndex), stages.length - 1);
  const currentStage = stages[safeIndex];
  const challengeIndex = stages.findIndex((s) => s.highlight === "challenge");
  const challengeFound = challengeIndex !== -1 && safeIndex >= challengeIndex;
  const isChallengeActive = currentStage.highlight === "challenge";
  const isSettled = currentStage.highlight === "ready";

  return (
    <div
      className="ecg-monitor p-5 sm:px-8 sm:py-6"
      role="status"
      aria-live="polite"
    >
      <div aria-hidden="true" className="ecg-monitor__grid" />
      <div aria-hidden="true" className="ecg-monitor__vignette" />

      <div className="relative space-y-5">
        {/* Top Monitor Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#929292]">
              FORENSIC SIGNAL MONITOR · {company.toUpperCase()} ·{" "}
              {role.toUpperCase()}
            </p>
            <p className="mt-1 font-mono text-xs text-[#A1A1AA]">
              Precomputed signal simulation · {stages.length} investigation
              stages
            </p>
          </div>

          <button
            type="button"
            onClick={onSkip}
            className="rounded-lg border border-[#2A2A2A] bg-[#0A0A0A] px-3 py-1.5 font-mono text-[11px] font-medium text-[#F3F4F6] transition-colors hover:border-[#646464] cursor-pointer"
          >
            Skip to Briefing →
          </button>
        </div>

        {/* Discovery Alert Banner directly above the ECG */}
        <div
          className={`ecg-monitor__alert rounded-xl px-4 py-3 ${
            isChallengeActive
              ? "ecg-monitor__alert--critical"
              : challengeFound
                ? "ecg-monitor__alert--persisted"
                : ""
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-3">
              <span className="discovery-pulse" aria-hidden="true" />
              <span
                className={`font-mono text-[11px] font-bold uppercase tracking-[0.16em] ${
                  challengeFound ? "text-[#F3F4F6]" : "text-[#A1A1AA]"
                }`}
              >
                PUBLIC INTERVIEW CHALLENGE FOUND
              </span>
            </div>
            <span
              className={`font-mono text-[10px] uppercase tracking-[0.14em] ${
                isChallengeActive
                  ? "font-semibold text-[#C83243]"
                  : challengeFound
                    ? "text-[#C83243]"
                    : "text-[#646464]"
              }`}
            >
              {isChallengeActive
                ? "CRITICAL SIGNAL ACTIVE"
                : challengeFound
                  ? "SIGNAL LOGGED"
                  : "SCANNING REPOSITORIES"}
            </span>
          </div>

          <p className="mt-1.5 text-xs text-[#929292]">
            A public coding challenge associated with a Zephyr Cloud engineer
            was discovered in GitHub.
          </p>
        </div>

        {/* SVG ECG Heartbeat Waveform */}
        <div className="relative overflow-hidden rounded-xl border border-[#1E1E1E] bg-[#0A0A0A] px-2 py-3">
          <svg
            viewBox="0 0 900 180"
            preserveAspectRatio="none"
            className="research-ecg"
            aria-hidden="true"
          >
            {/* Faint horizontal center reference */}
            <line
              x1="0"
              y1="90"
              x2="900"
              y2="90"
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="1"
            />

            {/* Secondary faint dotted trace */}
            <path
              className="ecg-secondary"
              d="M0 118 H190 L205 112 L218 122 L232 118 H510 L526 110 L540 124 L555 118 H900"
              fill="none"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeDasharray="2 10"
            />

            {/* Primary dotted grey ECG waveform with varied QRS peaks */}
            <path
              className={`ecg-base ${isSettled ? "ecg-base--settled" : ""}`}
              d="
                M0 90
                H65
                L76 84
                L86 90
                L100 38
                L114 142
                L128 90
                L140 85
                L150 90
                H230
                L242 82
                L254 90
                L268 48
                L280 128
                L292 90
                H390
                L405 84
                L418 90
                L436 52
                L452 126
                L468 90
                H560
                L572 82
                L584 90
                L602 34
                L618 144
                L634 90
                L646 84
                L658 90
                H740
                L754 83
                L766 90
                L782 46
                L796 130
                L810 90
                H900
              "
              fill="none"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="2 8"
            />

            {/* Settled flat baseline for Stage 10 */}
            <line
              x1="0"
              y1="90"
              x2="900"
              y2="90"
              strokeWidth="2"
              strokeDasharray="2 8"
              className={`ecg-flat ${isSettled ? "ecg-flat--visible" : ""}`}
            />

            {/* Critical blood-red discovery spike overlay at Stage 04+ */}
            {challengeFound && !isSettled && (
              <path
                className="ecg-discovery-spike"
                d="M 405 90 L 422 90 L 430 98 L 442 10 L 456 162 L 468 90 L 484 90"
                fill="none"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray="2 7"
              />
            )}
          </svg>

          {/* Pulsing red discovery marker locked to the spike apex */}
          {challengeFound && !isSettled && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: "49.1%", top: "14%" }}
            >
              <span className="discovery-pulse" />
            </div>
          )}
        </div>

        {/* Active Milestone Readout (fixed min-height to prevent layout shifts) */}
        <div
          className={`min-h-[132px] rounded-xl border p-4 transition-colors ${
            isChallengeActive
              ? "border-[#C83243]/55 bg-[#0A0A0A]"
              : "border-[#222222] bg-[#0A0A0A]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-xs font-bold text-[#A1A1AA]">
                {currentStage.number} / {String(stages.length).padStart(2, "0")}
              </span>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F3F4F6]">
                {currentStage.label}
              </span>
            </div>

            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                isChallengeActive
                  ? "border-[#C83243]/60 bg-[#C83243]/15 text-[#C83243]"
                  : "border-[#2D2D2D] bg-[#050505] text-[#A1A1AA]"
              }`}
            >
              STATUS: {currentStage.statusLabel}
            </span>
          </div>

          <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-[#929292]">
            {currentStage.description}
          </p>

          {currentStage.sourceLabel && currentStage.sourceUrl && (
            <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="text-[#646464]">SOURCE:</span>
              <a
                href={currentStage.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`underline underline-offset-2 transition-colors ${
                  isChallengeActive
                    ? "text-[#F3F4F6] hover:text-[#C83243]"
                    : "text-[#A1A1AA] hover:text-[#F3F4F6]"
                }`}
              >
                {currentStage.sourceLabel} ↗
              </a>
            </div>
          )}
        </div>

        {/* Compact 10-Milestone Orientation Strip */}
        <ol
          aria-label="Investigation milestones"
          className="grid grid-cols-5 gap-1.5 sm:grid-cols-10"
        >
          {stages.map((stage, idx) => {
            const isCompleted = idx < safeIndex;
            const isCurrent = idx === safeIndex;
            const isChallenge = stage.highlight === "challenge";
            const isMarkedChallenge = isChallenge && challengeFound;

            return (
              <li
                key={stage.number}
                title={`${stage.number} — ${stage.label}`}
                className={`flex flex-col items-center rounded-lg border px-1.5 py-2 text-center transition-colors ${
                  isMarkedChallenge
                    ? "border-[#C83243]/60 bg-[#C83243]/10"
                    : isCurrent
                      ? "border-[#A1A1AA]/50 bg-[#141414]"
                      : isCompleted
                        ? "border-[#262626] bg-[#0A0A0A]"
                        : "border-[#181818] bg-[#050505]"
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold ${
                    isMarkedChallenge
                      ? "text-[#C83243]"
                      : isCurrent
                        ? "text-[#F3F4F6]"
                        : isCompleted
                          ? "text-[#A1A1AA]"
                          : "text-[#646464]"
                  }`}
                >
                  {stage.number}
                </span>
                <span
                  aria-hidden="true"
                  className={`mt-1 h-1 w-4 rounded-full ${
                    isMarkedChallenge
                      ? "bg-[#C83243]"
                      : isCurrent
                        ? "bg-[#F3F4F6]"
                        : isCompleted
                          ? "bg-[#A1A1AA]"
                          : "bg-[#414141]"
                  }`}
                />
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
