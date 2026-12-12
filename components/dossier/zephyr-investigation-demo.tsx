"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ZEPHYR_DOSSIER_DATASET,
  ZEPHYR_INVESTIGATION_STAGES,
} from "@/data/dossier";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { DossierPreview } from "./dossier-preview";

type DemoPhase = "idle" | "investigating" | "ready";

const STAGE_INTERVAL_MS = 380;

const INPUT_CLASSES =
  "rounded-lg border border-neutral-800 bg-black px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500";

const LABEL_CLASSES =
  "text-xs font-medium uppercase tracking-wide text-neutral-300";

/**
 * Interactive preconfigured Zephyr Cloud investigation demo using the exact
 * form & control styling from GranularSourceControls.tsx in
 * interview-questions-investigator/frontend.
 */
export function ZephyrInvestigationDemo() {
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [currentStageIndex, setCurrentStageIndex] = useState(0);

  // Interactive form controls matching GranularSourceControls.tsx
  const [depth, setDepth] = useState("deep");
  const [profilesLimit, setProfilesLimit] = useState("25");
  const [scraperMode, setScraperMode] = useState("Full ($8 per 1k)");
  const [glassdoorLimit, setGlassdoorLimit] = useState("25");
  const [glassdoorCommand, setGlassdoorCommand] = useState("interviews");
  const [enrichmentOpen, setEnrichmentOpen] = useState(false);
  const [jdKind, setJdKind] = useState<"text" | "url">("text");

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

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      startDemo();
    },
    [startDemo]
  );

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
              ? "New Investigation"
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
        <div className="p-5 sm:px-8 sm:py-6">
          <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/40 p-5 backdrop-blur-sm transition-all hover:border-neutral-700/80">
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-4">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="demo-company" className={LABEL_CLASSES}>
                  Company
                </label>
                <input
                  id="demo-company"
                  name="company"
                  value={meta.company}
                  readOnly
                  aria-invalid="false"
                  placeholder="Google"
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="demo-role" className={LABEL_CLASSES}>
                  Role
                </label>
                <input
                  id="demo-role"
                  name="role"
                  value={meta.role}
                  readOnly
                  aria-invalid="false"
                  placeholder="Senior Software Engineer"
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="depth" className={LABEL_CLASSES}>
                  Depth
                </label>
                <select
                  id="depth"
                  name="depth"
                  value={depth}
                  onChange={(e) => setDepth(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="quick">Quick</option>
                  <option value="standard">Standard</option>
                  <option value="deep">Deep</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="linkedin-profiles-limit"
                  className={LABEL_CLASSES}
                >
                  Profile Count
                </label>
                <select
                  id="linkedin-profiles-limit"
                  name="linkedin-profiles-limit"
                  value={profilesLimit}
                  onChange={(e) => setProfilesLimit(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="10">10 profiles (Quick / Focused)</option>
                  <option value="25">25 profiles (Standard / Recommended)</option>
                  <option value="50">50 profiles (Deep / Comprehensive)</option>
                  <option value="100">100 profiles (Enterprise Max)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label
                  htmlFor="linkedin-profile-scraper-mode"
                  className={LABEL_CLASSES}
                >
                  Scraper Mode
                </label>
                <select
                  id="linkedin-profile-scraper-mode"
                  name="linkedin-profile-scraper-mode"
                  value={scraperMode}
                  onChange={(e) => setScraperMode(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="Full ($8 per 1k)">
                    Full Profile ($8 / 1k) — Complete history &amp; skills
                    (Recommended)
                  </option>
                  <option value="Short ($4 per 1k)">
                    Short Profile ($4 / 1k) — Name, title, location
                  </option>
                  <option value="Full + email search ($12 per 1k)">
                    Full + Email ($12 / 1k) — Full data + email discovery
                  </option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="glassdoor-max-items" className={LABEL_CLASSES}>
                  Glassdoor Record Count
                </label>
                <select
                  id="glassdoor-max-items"
                  name="glassdoor-max-items"
                  value={glassdoorLimit}
                  onChange={(e) => setGlassdoorLimit(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="10">10 records (Quick / Focused)</option>
                  <option value="25">25 records (Standard / Recommended)</option>
                  <option value="50">50 records (Deep / Comprehensive)</option>
                  <option value="100">100 records (Maximum)</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="glassdoor-command" className={LABEL_CLASSES}>
                  Glassdoor Collection Type
                </label>
                <select
                  id="glassdoor-command"
                  name="glassdoor-command"
                  value={glassdoorCommand}
                  onChange={(e) => setGlassdoorCommand(e.target.value)}
                  className={INPUT_CLASSES}
                >
                  <option value="interviews">Interview Experiences</option>
                  <option value="reviews">Company Reviews</option>
                </select>
              </div>

              <div className="sm:col-span-4">
                <button
                  type="button"
                  aria-expanded={enrichmentOpen}
                  onClick={() => setEnrichmentOpen((prev) => !prev)}
                  className="flex w-full items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/40 px-3 py-2 text-sm font-medium text-neutral-300 transition-all hover:border-neutral-700 hover:bg-neutral-900/70 cursor-pointer"
                >
                  <span className="text-xs">{enrichmentOpen ? "▾" : "▸"}</span>
                  <span>
                    Enrich Opportunity (Job Description, Interviewer, Website)
                  </span>
                  <span className="ml-auto rounded-full bg-neutral-700 px-2 py-0.5 text-xs text-neutral-300">
                    1 detail attached
                  </span>
                </button>
              </div>

              {enrichmentOpen && (
                <div className="sm:col-span-4 grid gap-3 border-t border-neutral-800/80 pt-3">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="website-url" className={LABEL_CLASSES}>
                      Company Website
                    </label>
                    <input
                      id="website-url"
                      name="website-url"
                      value={meta.websiteUrl}
                      readOnly
                      placeholder="https://stripe.com"
                      className={INPUT_CLASSES}
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="glassdoor-url" className={LABEL_CLASSES}>
                      Glassdoor Company URL
                    </label>
                    <input
                      id="glassdoor-url"
                      name="glassdoor-url"
                      value=""
                      readOnly
                      placeholder="https://www.glassdoor.com/Overview/Working-at-Company-EI_IE123456.htm"
                      aria-describedby="glassdoor-url-help"
                      className={INPUT_CLASSES}
                    />
                    <p id="glassdoor-url-help" className="text-xs text-neutral-400">
                      Paste the company&apos;s Glassdoor profile URL. Used to
                      collect company reviews and interview experiences.
                    </p>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <span className={LABEL_CLASSES}>Job Description</span>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        aria-pressed={jdKind === "text"}
                        onClick={() => setJdKind("text")}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                          jdKind === "text"
                            ? "border-neutral-800 bg-neutral-900 text-white"
                            : "border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900/70"
                        }`}
                      >
                        Text
                      </button>
                      <button
                        type="button"
                        aria-pressed={jdKind === "url"}
                        onClick={() => setJdKind("url")}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                          jdKind === "url"
                            ? "border-neutral-800 bg-neutral-900 text-white"
                            : "border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-neutral-700 hover:bg-neutral-900/70"
                        }`}
                      >
                        URL
                      </button>
                    </div>
                    <textarea
                      id="jd-value"
                      name="jd-value"
                      rows={2}
                      readOnly
                      value=""
                      placeholder="Optional in this demo — click Run Sample Investigation to inspect public Zephyr Cloud signals…"
                      className={INPUT_CLASSES}
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="interviewer-name" className={LABEL_CLASSES}>
                        Interviewer Name
                      </label>
                      <input
                        id="interviewer-name"
                        name="interviewer-name"
                        value=""
                        readOnly
                        placeholder="Taylor Swift"
                        className={INPUT_CLASSES}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="interviewer-email" className={LABEL_CLASSES}>
                        Interviewer Email
                      </label>
                      <input
                        id="interviewer-email"
                        name="interviewer-email"
                        value=""
                        readOnly
                        placeholder="hiring@stripe.com"
                        className={INPUT_CLASSES}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="interviewer-github" className={LABEL_CLASSES}>
                        GitHub / LinkedIn URL
                      </label>
                      <input
                        id="interviewer-github"
                        name="interviewer-github"
                        value=""
                        readOnly
                        placeholder="https://github.com/stripe"
                        className={INPUT_CLASSES}
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="sm:col-span-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="rounded border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 text-xs text-neutral-300">
                  Preconfigured demo: <strong>{meta.company}</strong> •{" "}
                  {meta.role} (precomputed public signals)
                </div>

                <div className="flex flex-wrap items-center gap-2 ml-auto">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-black transition-all hover:bg-neutral-200 active:scale-[0.99] disabled:opacity-40 disabled:pointer-events-none shadow-sm cursor-pointer"
                  >
                    Run Sample Investigation
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : (
        /* Live Progress Sequence (mirrors Live progress section in original frontend) */
        <div
          className="p-5 sm:px-8 sm:py-7 space-y-5"
          role="status"
          aria-live="polite"
        >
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
              const isChallenge =
                stage.highlight === "challenge" && (isDone || isActive);
              const isGlassdoor =
                stage.highlight === "glassdoor" && glassdoorChecked;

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
