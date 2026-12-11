"use client";

import { useState } from "react";
import {
  DOSSIER_MODULES,
  DOSSIER_SAMPLE_META,
  DOSSIER_SAMPLE_QUESTIONS,
  DOSSIER_VERIFIED_SOURCES,
} from "@/data/dossier";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { DossierHeader } from "./dossier-header";
import { DossierModule } from "./dossier-module";
import { DossierFinding } from "./dossier-finding";

type DossierTab = "all" | "modules" | "questions" | "sources";

const TABS: Array<{ id: DossierTab; label: string }> = [
  { id: "all", label: "Full Dossier" },
  { id: "modules", label: "5 Intelligence Modules" },
  { id: "questions", label: "Ranked Questions" },
  { id: "sources", label: "Verified Sources [1–6]" },
];

/**
 * Flagship product demonstration combining the real UI patterns of
 * rp-interviews-investigator (ReportSummary, CompanyIntel, QuestionCard,
 * CandidateStrategyBrief Verified Sources, and segmented controls).
 */
export function DossierPreview() {
  const [activeTab, setActiveTab] = useState<DossierTab>("all");

  const showModules = activeTab === "all" || activeTab === "modules";
  const showQuestions = activeTab === "all" || activeTab === "questions";
  const showSources = activeTab === "all" || activeTab === "sources";

  return (
    <DossierFrame>
      <DossierHeader />

      <div className="space-y-8 p-4 sm:p-7">
        {/* Executive Summary Card (matches ReportSummary.tsx) + View Switcher */}
        <div className="space-y-5">
          <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-medium uppercase tracking-wider text-neutral-400">
                Executive Summary (Version {DOSSIER_SAMPLE_META.version})
              </h3>
              <span className="font-mono text-[11px] text-emerald-400">
                5 modules · 6 cited source groups
              </span>
            </div>
            <p className="mt-2.5 text-sm sm:text-base leading-relaxed text-neutral-100">
              {DOSSIER_SAMPLE_META.summary}
            </p>
          </div>

          {/* Segmented View Bar matching ResultsView.tsx / ReportSummary.tsx */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Inspect dossier sections:
            </span>
            <div
              role="tablist"
              aria-label="Dossier preview sections"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-neutral-800 bg-black p-1"
            >
              {TABS.map((tab) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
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

        {/* 5 Dossier Intelligence Modules */}
        {showModules && (
          <div>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-base font-semibold text-white">
                Structured Intelligence Modules
              </h3>
              <span className="font-mono text-xs text-neutral-500">
                Every finding classified by evidence grounding
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {DOSSIER_MODULES.map((mod) => (
                <DossierModule key={mod.number} module={mod} />
              ))}
            </div>
          </div>
        )}

        {/* Ranked Interview Questions (matches ResultsView.tsx + QuestionCard.tsx) */}
        {showQuestions && (
          <div>
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-white">
                  Ranked Interview Questions &amp; Preparation Prompts
                </h3>
                <p className="mt-0.5 text-xs text-neutral-400">
                  Sample preview of top evidence-backed questions with source reasoning.
                </p>
              </div>
              <div
                aria-hidden="true"
                className="flex items-center gap-1 rounded-lg border border-neutral-800 bg-black p-1 text-xs"
              >
                <span className="rounded-md bg-white px-2.5 py-1 font-semibold text-black">
                  Sample Top 3
                </span>
                <span className="px-2.5 py-1 text-neutral-500">Top 10</span>
                <span className="px-2.5 py-1 text-neutral-500">Top 20</span>
              </div>
            </div>

            <ol className="space-y-3">
              {DOSSIER_SAMPLE_QUESTIONS.map((question) => (
                <DossierFinding key={question.rank} question={question} />
              ))}
            </ol>
          </div>
        )}

        {/* Verified Sources Trail (matches CandidateStrategyBrief.tsx & 6-interview-kgb.tsx) */}
        {showSources && (
          <div className="border-t border-neutral-800/80 pt-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Research Trail · Citations [1]–[{DOSSIER_VERIFIED_SOURCES.length}]
              </h3>
              <span className="font-mono text-[11px] text-neutral-500">
                Identifiable source attribution
              </span>
            </div>
            <ol className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {DOSSIER_VERIFIED_SOURCES.map((src) => (
                <li
                  key={src.citeIndex}
                  className="flex items-start gap-2.5 rounded-lg border border-neutral-800/70 bg-neutral-950/60 px-3.5 py-2.5 text-xs"
                >
                  <span className="inline-flex h-5 shrink-0 items-center justify-center rounded border border-emerald-500/25 bg-emerald-500/10 px-1.5 font-mono text-[10px] font-semibold text-emerald-300">
                    [{src.citeIndex}]
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-neutral-200 truncate">
                      {src.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-neutral-500 truncate">
                      {src.domain} · {src.kind}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>

      {/* Dossier Transparency Footer */}
      <div className="border-t border-neutral-800/80 bg-black/80 px-4 py-4 sm:px-7">
        <p className="font-mono text-xs text-neutral-500 leading-relaxed">
          SAMPLE CASE — ILLUSTRATIVE DATA ONLY. Grounding badges distinguish{" "}
          <span className="text-emerald-400">Direct Evidence</span>,{" "}
          <span className="text-sky-300">Inferred</span> findings and{" "}
          <span className="text-neutral-300">General Knowledge</span>; actual
          dossiers depend on public source availability for your target company.
        </p>
      </div>
    </DossierFrame>
  );
}
