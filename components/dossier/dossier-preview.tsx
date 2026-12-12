"use client";

import { useState } from "react";
import {
  ZEPHYR_DOSSIER_DATASET,
  type DossierDataset,
} from "@/data/dossier";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { DossierHeader } from "./dossier-header";
import { DossierModule } from "./dossier-module";
import { DossierFinding } from "./dossier-finding";

type DossierTab = "all" | "modules" | "questions" | "sources";

export interface DossierPreviewProps {
  dataset?: DossierDataset;
  onReplay?: () => void;
}

export function DossierPreview({
  dataset = ZEPHYR_DOSSIER_DATASET,
  onReplay,
}: DossierPreviewProps) {
  const [activeTab, setActiveTab] = useState<DossierTab>("questions");
  const [challengeOpen, setChallengeOpen] = useState(false);
  const [showAllQuestions, setShowAllQuestions] = useState(false);

  const tabs: Array<{ id: DossierTab; label: string }> = [
    { id: "questions", label: "Ranked Questions" },
    { id: "modules", label: `Briefing Sections (${dataset.modules.length})` },
    { id: "sources", label: "Supporting Sources" },
    { id: "all", label: "Full Briefing" },
  ];

  const showModules = activeTab === "all" || activeTab === "modules";
  const showQuestions = activeTab === "all" || activeTab === "questions";
  const showSources = activeTab === "all" || activeTab === "sources";

  const visibleQuestions = showAllQuestions
    ? dataset.questions
    : dataset.questions.slice(0, 3);

  const { challengeDiscovery, glassdoorNotice } = dataset;

  return (
    <DossierFrame>
      <DossierHeader meta={dataset.meta} onReplay={onReplay} />

      <div className="space-y-5 px-5 py-5 sm:px-8 sm:py-6">
        {/* Executive Summary + Prominent Public Interview Challenge Signal */}
        <div className="space-y-3.5">
          <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-3.5 sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-[11px] font-medium uppercase tracking-wider text-neutral-400">
                Executive Summary
              </h3>
              <span className="font-mono text-[11px] text-emerald-400">
                {dataset.modules.length} briefing sections · Evidence-backed
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-neutral-200">
              {dataset.meta.summary}
            </p>
          </div>

          {/* Clickable Public Interview Challenge Discovery Banner */}
          <div className="overflow-hidden rounded-xl border border-rose-500/35 bg-gradient-to-r from-rose-500/[0.08] via-neutral-950/90 to-neutral-950/90">
            <button
              type="button"
              onClick={() => setChallengeOpen((prev) => !prev)}
              aria-expanded={challengeOpen}
              className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-rose-500/[0.04] cursor-pointer"
            >
              <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5">
                <span className="relative inline-flex h-2.5 w-2.5 shrink-0">
                  <span
                    aria-hidden="true"
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-400 opacity-75 motion-reduce:animate-none"
                  />
                  <span
                    aria-hidden="true"
                    className="relative inline-flex h-2.5 w-2.5 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)]"
                  />
                </span>
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-rose-300">
                  {challengeDiscovery.badgeLabel}
                </span>
                <span className="hidden sm:inline text-neutral-600">·</span>
                <span className="text-xs text-neutral-200">
                  {challengeDiscovery.summary}
                </span>
              </div>

              <span className="shrink-0 rounded-md border border-rose-500/30 bg-rose-500/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-rose-200">
                {challengeOpen ? "Hide Signal ▲" : "Inspect Signal ▼"}
              </span>
            </button>

            {challengeOpen && (
              <div className="border-t border-rose-500/20 bg-black/50 px-4 py-3.5 text-xs space-y-3">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-neutral-800/90 bg-neutral-950/80 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Public Challenge Repository
                    </p>
                    <a
                      href={challengeDiscovery.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-mono text-xs font-semibold text-emerald-300 hover:text-emerald-200 transition-colors"
                    >
                      <span>{challengeDiscovery.repoName}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                    <p className="mt-1 text-[11px] text-neutral-400">
                      Explicitly titled &ldquo;Zephyr Interview Challenge&rdquo;
                    </p>
                  </div>

                  <div className="rounded-lg border border-neutral-800/90 bg-neutral-950/80 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                      Repository Owner &amp; Public Role
                    </p>
                    <a
                      href={challengeDiscovery.ownerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-flex items-center gap-1 font-semibold text-white hover:text-emerald-300 transition-colors"
                    >
                      <span>{challengeDiscovery.ownerName}</span>
                      <span aria-hidden="true" className="font-mono text-xs text-neutral-400">
                        ↗
                      </span>
                    </a>
                    <p className="mt-1 text-[11px] text-neutral-400">
                      {challengeDiscovery.ownerRole}
                    </p>
                  </div>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-400">
                    Four Assessment Themes Documented in README:
                  </p>
                  <ul className="mt-1.5 flex flex-wrap gap-1.5">
                    {challengeDiscovery.challengeAreas.map((area) => (
                      <li
                        key={area}
                        className="rounded-md border border-neutral-800 bg-neutral-900/90 px-2.5 py-1 font-mono text-[11px] text-neutral-200"
                      >
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>

                <p className="rounded-lg border border-neutral-800/80 bg-neutral-950/70 px-3 py-2 font-mono text-[11px] leading-relaxed text-neutral-400">
                  {challengeDiscovery.qualification}
                </p>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Inspect briefing sections:
            </span>
            <div
              role="tablist"
              aria-label="Dossier preview sections"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-800 bg-black p-1"
            >
              {tabs.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                      selected
                        ? "bg-white text-black font-semibold"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 5 Dossier Intelligence Sections */}
        {showModules && (
          <div>
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-sm sm:text-base font-semibold text-white">
                Company-Specific Dossier Structure
              </h3>
              <span className="font-mono text-[11px] text-neutral-500">
                Documented facts vs. inferred questions clearly labeled
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3.5 lg:grid-cols-2">
              {dataset.modules.map((mod) => (
                <DossierModule key={mod.number} module={mod} />
              ))}
            </div>
          </div>
        )}

        {/* Ranked Practice Questions */}
        {showQuestions && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Ranked Practice Questions
                </h3>
                <p className="mt-0.5 text-xs text-neutral-400">
                  Inferred practice questions prioritized from public challenge
                  scope and company engineering signals.
                </p>
              </div>
              <div
                aria-hidden="true"
                className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-black p-1 text-[11px]"
              >
                <span className="rounded-md bg-white px-2 py-0.5 font-semibold text-black">
                  Top 10
                </span>
                <span className="px-2 py-0.5 text-neutral-500">Top 25</span>
                <span className="px-2 py-0.5 text-neutral-500">Top 50</span>
              </div>
            </div>

            <ol className="space-y-2.5">
              {visibleQuestions.map((question) => (
                <DossierFinding key={question.rank} question={question} />
              ))}
            </ol>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-dashed border-neutral-800 bg-neutral-950/50 px-3.5 py-2.5 font-mono text-[11px] text-neutral-400">
              <span>
                Showing {visibleQuestions.length} of {dataset.questions.length}{" "}
                ranked Top-10 practice questions (full dossiers also include Top
                25 &amp; Top 50 tiers).
              </span>
              {dataset.questions.length > 3 && (
                <button
                  type="button"
                  onClick={() => setShowAllQuestions((prev) => !prev)}
                  className="font-semibold text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                >
                  {showAllQuestions
                    ? "Collapse to Top 3 ▲"
                    : `Show all ${dataset.questions.length} Top-10 questions ▼`}
                </button>
              )}
            </div>

            {/* Glassdoor Source Integrity Notice */}
            <div className="mt-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.05] px-4 py-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-amber-300">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-amber-400"
                  />
                  <span>{glassdoorNotice.statusLabel}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                  {glassdoorNotice.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-amber-200 hover:border-amber-400/60 hover:text-white transition-colors"
                    >
                      [{link.citeIndex}] {link.label} ↗
                    </a>
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-neutral-300">
                {glassdoorNotice.explanation}
              </p>
            </div>
          </div>
        )}

        {/* Source-Linked Evidence Trail */}
        {showSources && (
          <div className="border-t border-neutral-800/80 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Source-Linked Evidence · Citations [1]–[{dataset.sources.length}]
              </h3>
              <span className="font-mono text-[11px] text-neutral-500">
                Click any source to inspect the public record
              </span>
            </div>
            <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {dataset.sources.map((src) => {
                const isExcluded =
                  src.verificationStatus === "unverified_excluded";
                const cardClasses = `flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-xs transition-colors ${
                  isExcluded
                    ? "border-amber-500/25 bg-amber-500/[0.04] hover:border-amber-400/50"
                    : "border-neutral-800/70 bg-neutral-950/60 hover:border-neutral-600"
                }`;

                const content = (
                  <>
                    <span
                      className={`inline-flex h-5 shrink-0 items-center justify-center rounded border px-1.5 font-mono text-[10px] font-semibold ${
                        isExcluded
                          ? "border-amber-500/30 bg-amber-500/10 text-amber-300"
                          : "border-emerald-500/25 bg-emerald-500/10 text-emerald-300"
                      }`}
                    >
                      [{src.citeIndex}]
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-neutral-200 truncate">
                        {src.label} {src.url ? "↗" : ""}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-neutral-500 truncate">
                        {src.domain} · {src.kind}
                      </p>
                    </div>
                  </>
                );

                return (
                  <li key={src.citeIndex}>
                    {src.url ? (
                      <a
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cardClasses}
                      >
                        {content}
                      </a>
                    ) : (
                      <div className={cardClasses}>{content}</div>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>

      {/* Illustrative Score & Grounding Disclosure */}
      <div className="border-t border-neutral-800/80 bg-black/80 px-5 py-3 sm:px-8">
        <p className="font-mono text-[11px] text-neutral-400 leading-relaxed">
          {dataset.disclosure}
        </p>
      </div>
    </DossierFrame>
  );
}
