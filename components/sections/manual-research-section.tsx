import Link from "next/link";
import { SectionIndex } from "@/components/brand/section-index";
import { Reveal } from "@/components/ui/reveal";
import { ManualResearchPanel } from "@/components/investigation/manual-research-panel";
import { AgentSourceConnector } from "@/components/investigation/agent-source-connector";
import { AgentNetwork } from "@/components/investigation/agent-network";
import { InvestigationOutput } from "@/components/investigation/investigation-output";

const MECHANISM_INPUTS = [
  "Company Research",
  "Interview History",
  "Engineering Team Analysis",
  "Role Requirements",
];

export function ManualResearchSection() {
  return (
    <Reveal
      id="manual-research"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#030304] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="max-w-4xl">
          <SectionIndex
            index="02"
            label="The Investigation"
            tone="emerald"
            meta="Manual Research vs. Interview KGB"
          />
          <h2 className="heading-section mt-5 font-bold text-white">
            You could do all this research yourself.{" "}
            <span className="text-emerald-400">But who has the time?</span>
          </h2>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left column: What manual research + connecting the dots actually requires */}
          <div className="space-y-4 lg:col-span-6">
            <p className="text-base sm:text-lg font-medium text-neutral-200 leading-relaxed">
              Preparing for a technical interview means going far beyond reading
              the job description.
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              You would need to investigate the company, analyze the hiring
              managers and engineering team&apos;s LinkedIn profiles, explore
              their GitHub repositories, watch CEO and CTO interviews, and dig
              through hundreds of Glassdoor and Reddit comments from candidates
              who have already interviewed there.
            </p>
            <p className="pt-1 text-base font-semibold text-white">
              Then comes the hard part: connecting the dots.
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Compare real interview reports against commonly asked questions
              for your role and seniority. Analyze recurring patterns.
              Cross-reference the team&apos;s actual engineering work with the
              skills in the job description. Use statistical analysis and
              machine learning to rank the questions most likely to appear in
              your interview.
            </p>
          </div>

          {/* Right column: Automated alternative + Simple Mechanism Visual */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-xl border border-emerald-500/25 bg-neutral-950/90 p-5 sm:p-6 space-y-3">
              <p className="text-base sm:text-lg font-bold text-emerald-400">
                Interview KGB automates this entire investigation.
              </p>
              <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                Six specialized AI agents research different sources, analyze
                the findings, connect the evidence and generate a ranked list of
                likely interview questions.
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                Instead of spending hours doing the research yourself, you get
                one comprehensive intelligence dossier.
              </p>
            </div>

            {/* Simple Mechanism Visual */}
            <div className="rounded-xl border border-neutral-800/90 bg-[#070809] p-5 sm:p-6">
              <div className="flex flex-col items-center text-center">
                {/* Step 1: Inputs */}
                <div className="flex flex-wrap items-center justify-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider">
                  {MECHANISM_INPUTS.map((label, idx) => (
                    <span key={label} className="inline-flex items-center gap-1.5">
                      <span className="rounded-md border border-neutral-800 bg-neutral-950 px-2.5 py-1 text-neutral-200">
                        {label}
                      </span>
                      {idx < MECHANISM_INPUTS.length - 1 && (
                        <span aria-hidden="true" className="text-neutral-600">
                          +
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <span
                  aria-hidden="true"
                  className="my-2.5 font-mono text-sm text-emerald-400"
                >
                  ↓
                </span>

                {/* Step 2: Analysis */}
                <div className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  Statistical Analysis &amp; Machine Learning
                </div>

                <span
                  aria-hidden="true"
                  className="my-2.5 font-mono text-sm text-emerald-400"
                >
                  ↓
                </span>

                {/* Step 3: Output */}
                <div className="rounded-md border border-emerald-400/40 bg-[#052e16]/70 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
                  Ranked Interview Questions
                </div>

                <p className="mt-3 text-xs text-neutral-400">
                  Questions prioritized according to their alignment with the
                  available research evidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Stage Connected Narrative */}
        <div className="mt-14">
          {/* STAGE 01 — MANUAL RESEARCH (CHAOS) */}
          <ManualResearchPanel />

          {/* Connector 01 -> 02 */}
          <AgentSourceConnector
            fromTone="crimson"
            label="Automated Investigation · Replace Manual Tab-Hopping"
          />

          {/* STAGE 02 — SIX SPECIALIZED AI RESEARCH AGENTS */}
          <AgentNetwork />

          {/* Connector 02 -> 03 */}
          <AgentSourceConnector
            fromTone="emerald"
            label="Cross-Reference & Synthesize · Into One Dossier"
          />

          {/* STAGE 03 — INTELLIGENCE DOSSIER OUTPUT */}
          <InvestigationOutput />
        </div>

        {/* Standalone Closing Statement */}
        <div className="mt-14 rounded-2xl border border-neutral-800/90 bg-neutral-950/90 p-7 sm:p-10 text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-emerald-400">
            40 tabs. 10 sources. Hours of research — automated.
          </p>
          <h3 className="mt-2.5 text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Know what they are likely to ask{" "}
            <span className="text-emerald-400">
              before you walk into the room.
            </span>
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-neutral-300 leading-relaxed">
            Six specialized research agents do the digging. You get the
            intelligence dossier.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#early-access"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-black shadow-sm transition-colors hover:bg-neutral-200"
            >
              <span>Get Founder&apos;s Early Access</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#the-dossier"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-5 py-3 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
            >
              Inspect Full Sample Dossier
            </Link>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
