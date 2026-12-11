import Link from "next/link";
import { SectionIndex } from "@/components/brand/section-index";
import { Reveal } from "@/components/ui/reveal";
import { ManualResearchPanel } from "@/components/investigation/manual-research-panel";
import { AgentSourceConnector } from "@/components/investigation/agent-source-connector";
import { AgentNetwork } from "@/components/investigation/agent-network";
import { InvestigationOutput } from "@/components/investigation/investigation-output";

export function ManualResearchSection() {
  return (
    <Reveal
      id="manual-research"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#030304] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Introduction */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex
              index="02"
              label="The Investigation"
              tone="emerald"
              meta="Manual Research vs. Interview KGB"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              You could research all of this yourself.{" "}
              <span className="text-emerald-400">But who has the time?</span>
            </h2>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Preparing properly for a technical interview means going far
              beyond reading the job description. You need to investigate the
              company, understand its engineering team, examine the people
              interviewing you, and discover what previous candidates
              experienced.
            </p>
            <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
              You could spend hours opening tabs, collecting information and
              connecting the dots. Or let Interview KGB handle the
              investigation.
            </p>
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
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            40 tabs. 10 sources. Hours of research.
          </p>
          <h3 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-white">
            Or one{" "}
            <span className="text-emerald-400">
              Interview KGB investigation.
            </span>
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-neutral-300 leading-relaxed">
            Six specialized research agents do the digging. You get the
            intelligence dossier.{" "}
            <strong className="text-white">
              You prepare for the interview. We investigate what you&apos;re
              walking into.
            </strong>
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
