import { DOSSIER_OUTPUT_ITEMS } from "@/data/manual-research";
import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { EvidenceBadge } from "@/components/visual/evidence-badge";

/**
 * STAGE 03 — INTELLIGENCE DOSSIER OUTPUT
 *
 * Pairs the six dossier deliverables with a compact, product-authentic
 * intelligence briefing card modeled on rp-interviews-investigator.
 */
export function InvestigationOutput() {
  return (
    <div className="rounded-2xl border border-emerald-500/25 bg-[#070709] p-5 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      <div className="grid gap-10 lg:grid-cols-12 items-center">
        {/* Left: Output Deliverables Copy */}
        <div className="lg:col-span-5">
          <SectionIndex
            index="03"
            label="Intelligence Output"
            tone="emerald"
            meta="One Structured Briefing"
          />

          <h3 className="heading-subsection mt-4 font-bold text-white">
            From scattered information to{" "}
            <span className="text-emerald-400">one intelligence dossier.</span>
          </h3>

          <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
            Instead of manually collecting information from dozens of sources,
            receive a structured briefing that brings the most relevant findings
            together.
          </p>

          <ul className="mt-6 space-y-2.5">
            {DOSSIER_OUTPUT_ITEMS.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-sm text-neutral-200"
              >
                <span
                  aria-hidden="true"
                  className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-[10px] text-emerald-400"
                >
                  ✓
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 rounded-xl border-l-2 border-l-emerald-400 border border-neutral-800/80 bg-neutral-950/90 px-4 py-3.5">
            <p className="text-sm sm:text-base font-semibold text-white">
              Your job is to prepare for the interview. Our agents handle the
              investigation.
            </p>
          </div>
        </div>

        {/* Right: Product-Authentic Compact Dossier Output Card */}
        <div className="lg:col-span-7">
          <DossierFrame>
            {/* Dossier Top Chrome */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 bg-neutral-950 px-4 py-3 sm:px-5">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-emerald-400"
                />
                <span className="text-xs font-semibold text-white">
                  InterviewKGB · Intelligence Dossier
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <StatusIndicator status="completed" />
                <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
                  Sample · Illustrative
                </span>
              </div>
            </div>

            {/* Workspace Context Bar */}
            <div className="border-b border-neutral-800/70 bg-black/70 px-4 py-3 sm:px-5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-neutral-300">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 mr-2">
                    Target:
                  </span>
                  <strong className="text-white">
                    Illustrative Engineering Team
                  </strong>{" "}
                  · Senior Software Engineer
                </span>
                <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-400">
                  6 Agent Streams Synthesized
                </span>
              </div>
            </div>

            {/* Sample Synthesized Findings */}
            <div className="space-y-3 p-4 sm:p-5">
              <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-emerald-400">
                    #01 · Ranked Interview Question
                  </span>
                  <EvidenceBadge grounding="direct_evidence" />
                </div>
                <p className="mt-2 text-sm font-medium text-neutral-100 leading-relaxed">
                  &ldquo;Walk through designing an idempotent event-ingestion
                  pipeline and isolating PostgreSQL lock contention under
                  concurrent retries.&rdquo;
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[10px] text-neutral-400">
                  <span className="rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-0.5">
                    [1] Public Eng Blog
                  </span>
                  <span className="rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-0.5">
                    [2] Candidate Loop Report
                  </span>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-emerald-300 ring-1 ring-inset ring-emerald-500/30">
                    Job Description
                  </span>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/60 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-neutral-200">
                      Hiring Team Signals
                    </span>
                    <EvidenceBadge grounding="direct_evidence" />
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    Public engineering talks and team repositories highlight
                    distributed event systems and observability.
                  </p>
                </div>

                <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/60 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-neutral-200">
                      Preparation Priorities
                    </span>
                    <EvidenceBadge grounding="inferred" />
                  </div>
                  <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                    Prioritize practical architecture trade-offs and debugging
                    scenarios over isolated textbook puzzles.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-neutral-800/80 bg-black/80 px-4 py-3 sm:px-5">
              <p className="font-mono text-[11px] text-neutral-500">
                Illustrative sample output · Documented evidence and inferred
                insights are clearly distinguished.
              </p>
            </div>
          </DossierFrame>
        </div>
      </div>
    </div>
  );
}
