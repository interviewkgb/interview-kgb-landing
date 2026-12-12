"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ZEPHYR_DOSSIER_DATASET,
  ZEPHYR_INVESTIGATION_STAGES,
} from "@/data/dossier";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { DossierPreview } from "./dossier-preview";

type DemoPhase = "idle" | "investigating" | "ready";

const STAGE_INTERVAL_MS = 380;

/**
 * Interactive preconfigured Zephyr Cloud investigation demo modeled on
 * GranularSourceControls.tsx + Live Progress in interview-questions-investigator/frontend.
 */
export function ZephyrInvestigationDemo() {
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  const startDemo = useCallback(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setPhase("ready");
      return;
    }
    setCurrentStageIndex(0);
    setPhase("investigating");
  }, []);

  const skipToBriefing = useCallback(() => {
    setPhase("ready");
  }, []);

  const replayDemo = useCallback(() => {
    setCurrentStageIndex(0);
    setPhase("idle");
  }, []);

  useEffect(() => {
    if (phase !== "investigating") return;

    const total = ZEPHYR_INVESTIGATION_STAGES.length;
    if (currentStageIndex >= total) {
      const finishTimer = window.setTimeout(() => {
        setPhase("ready");
      }, 420);
      return () => window.clearTimeout(finishTimer);
    }

    const pauseMs =
      ZEPHYR_INVESTIGATION_STAGES[currentStageIndex]?.highlight === "challenge"
        ? 680
        : STAGE_INTERVAL_MS;

    const timer = window.setTimeout(() => {
      setCurrentStageIndex((prev) => prev + 1);
    }, pauseMs);

    return () => window.clearTimeout(timer);
  }, [phase, currentStageIndex]);

  if (phase === "ready") {
    return (
      <DossierPreview
        dataset={ZEPHYR_DOSSIER_DATASET}
        onReplay={replayDemo}
      />
    );
  }

  const { meta, challengeDiscovery } = ZEPHYR_DOSSIER_DATASET;
  const totalStages = ZEPHYR_INVESTIGATION_STAGES.length;
  const progressPct = Math.min(
    100,
    Math.round((currentStageIndex / totalStages) * 100)
  );
  const challengeDiscovered = currentStageIndex >= 3;
  const glassdoorChecked = currentStageIndex >= 4;

  return (
    <DossierFrame>
      {/* Top Cockpit Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-neutral-800/80 bg-neutral-950/90 px-5 py-2.5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            InterviewKGB
          </span>
          <span className="text-neutral-700">/</span>
          <span className="font-mono text-xs text-neutral-400">
            {phase === "idle"
              ? "Investigation Cockpit"
              : "Running Sample Investigation"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            Preconfigured Demo
          </span>
          <span className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Concept Preview
          </span>
        </div>
      </div>

      {phase === "idle" ? (
        <div className="p-5 sm:px-8 sm:py-7 space-y-5">
          <div>
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-400">
              Interactive Product Walkthrough
            </p>
            <h3 className="mt-1 text-lg sm:text-xl font-semibold tracking-tight text-white">
              Investigate your next interview
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-neutral-400">
              Run a preconfigured demonstration on{" "}
              <span className="text-neutral-200 font-medium">
                {meta.company}
              </span>{" "}
              to see how Interview KGB connects public company, team, and
              repository signals into one briefing.
            </p>
          </div>

          {/* Prefilled Cockpit Form (mirrors GranularSourceControls.tsx) */}
          <div className="grid gap-3.5 sm:grid-cols-12">
            <div className="flex flex-col gap-1.5 sm:col-span-5">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-300">
                Company
              </span>
              <div className="flex h-11 items-center justify-between gap-2 rounded-lg border border-neutral-800 bg-black px-3.5 text-sm text-neutral-100">
                <span className="font-medium">{meta.company}</span>
                <a
                  href={meta.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-[11px] text-emerald-400 hover:text-emerald-300 transition-colors"
                >
                  {meta.websiteDomain} ↗
                </a>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-4">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-300">
                Target Role
              </span>
              <div className="flex h-11 items-center justify-between gap-2 rounded-lg border border-neutral-800 bg-black px-3.5 text-sm text-neutral-100">
                <span className="font-medium">{meta.role}</span>
                <span className="rounded border border-amber-500/25 bg-amber-500/10 px-1.5 py-0.5 font-mono text-[10px] text-amber-300">
                  Demo Role
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-1.5 sm:col-span-3">
              <span className="font-mono text-[11px] font-medium uppercase tracking-wide text-neutral-300">
                Depth
              </span>
              <div
                aria-label="Investigation depth: Deep"
                className="grid h-11 grid-cols-3 items-center gap-1 rounded-lg border border-neutral-800 bg-black p-1 font-mono text-[11px]"
              >
                <span className="text-center text-neutral-500">Quick</span>
                <span className="text-center text-neutral-500">Std</span>
                <span className="rounded bg-neutral-800 py-1 text-center font-semibold text-emerald-300">
                  Deep
                </span>
              </div>
            </div>
          </div>

          {/* Enrichment / JD status row */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-neutral-800/80 bg-neutral-950/70 px-3.5 py-2.5 text-xs text-neutral-400">
            <span>
              <strong className="font-medium text-neutral-200">
                Job Description:
              </strong>{" "}
              None attached — demonstration uses verified public company,
              team, and GitHub signals.
            </span>
            <span className="font-mono text-[11px] text-neutral-500">
              {meta.roleNote}
            </span>
          </div>

          {/* Launch CTA + Honest Concept Disclosure */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={startDemo}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-400 px-6 py-3 text-sm font-semibold text-neutral-950 shadow-[0_0_30px_rgba(16,185,129,0.28)] transition-all hover:bg-emerald-300 cursor-pointer"
            >
              <span>Run Sample Investigation</span>
              <span aria-hidden="true">→</span>
            </button>

            <p className="font-mono text-[11px] text-neutral-500">
              Concept preview with precomputed research data — not a live scrape
              or API request.
            </p>
          </div>
        </div>
      ) : (
        /* Live Progress Sequence (mirrors Live progress section in original frontend) */
        <div className="p-5 sm:px-8 sm:py-7 space-y-5" role="status" aria-live="polite">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  Investigating {meta.company} · {meta.role}
                </h3>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400"
                  />
                  {currentStageIndex >= totalStages
                    ? "synthesizing"
                    : "running"}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-500">
                Stage {Math.min(totalStages, currentStageIndex + 1)} of{" "}
                {totalStages} · Precomputed demonstration sequence
              </p>
            </div>

            <button
              type="button"
              onClick={skipToBriefing}
              className="rounded-lg border border-neutral-800 bg-neutral-900/80 px-3 py-1.5 font-mono text-[11px] font-medium text-neutral-300 hover:border-neutral-700 hover:text-white transition-colors cursor-pointer"
            >
              Skip to Briefing →
            </button>
          </div>

          {/* Progress Bar */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400 transition-all duration-300 ease-out"
              style={{ width: `${Math.max(8, progressPct)}%` }}
            />
          </div>

          {/* Special Discovery Event Alert when Stage 04 activates */}
          {challengeDiscovered && (
            <div className="rounded-xl border border-rose-500/40 bg-rose-500/[0.08] px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="relative inline-flex h-2.5 w-2.5 shrink-0">
                    <span
                      aria-hidden="true"
                      className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75"
                    />
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500"
                    />
                  </span>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-rose-300">
                    {challengeDiscovery.badgeLabel}
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  <a
                    href={challengeDiscovery.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-300 hover:text-emerald-200 underline underline-offset-2"
                  >
                    {challengeDiscovery.repoName} ↗
                  </a>
                  <span className="text-neutral-600">·</span>
                  <a
                    href={challengeDiscovery.ownerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neutral-300 hover:text-white underline underline-offset-2"
                  >
                    {challengeDiscovery.ownerName} ↗
                  </a>
                </div>
              </div>
              <p className="mt-1 text-neutral-200">
                {challengeDiscovery.summary}
              </p>
            </div>
          )}

          {/* 8 Progressive Stages Grid */}
          <ol className="grid gap-2 sm:grid-cols-2">
            {ZEPHYR_INVESTIGATION_STAGES.map((stage, idx) => {
              const isDone = idx < currentStageIndex;
              const isActive = idx === currentStageIndex;
              const isChallenge = stage.highlight === "challenge" && (isDone || isActive);
              const isGlassdoor = stage.highlight === "glassdoor" && glassdoorChecked;

              return (
                <li
                  key={stage.number}
                  className={`flex items-start justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-xs transition-colors ${
                    isChallenge
                      ? "border-rose-500/35 bg-rose-500/[0.06]"
                      : isGlassdoor
                        ? "border-amber-500/30 bg-amber-500/[0.05]"
                        : isActive
                          ? "border-emerald-500/40 bg-emerald-500/[0.07]"
                          : isDone
                            ? "border-neutral-800 bg-neutral-950/80"
                            : "border-neutral-900 bg-neutral-950/30 opacity-50"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] font-semibold text-neutral-500">
                        {stage.number}
                      </span>
                      <span className="font-medium text-neutral-100 truncate">
                        {stage.label}
                      </span>
                    </div>
                    <p className="mt-0.5 font-mono text-[10px] text-neutral-400 truncate">
                      {stage.detail}
                    </p>
                  </div>

                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-medium ${
                      isChallenge
                        ? "border border-rose-500/35 bg-rose-500/15 text-rose-300"
                        : isGlassdoor
                          ? "border border-amber-500/30 bg-amber-500/10 text-amber-300"
                          : isDone
                            ? "border border-emerald-500/25 bg-emerald-500/10 text-emerald-400"
                            : isActive
                              ? "border border-neutral-600 bg-neutral-800 text-neutral-200 animate-pulse"
                              : "border border-neutral-800 text-neutral-600"
                    }`}
                  >
                    {isChallenge
                      ? "signal!"
                      : isGlassdoor
                        ? "excluded"
                        : isDone
                          ? "✓ done"
                          : isActive
                            ? "running"
                            : "queued"}
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </DossierFrame>
  );
}
