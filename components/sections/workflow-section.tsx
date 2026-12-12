import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { InvestigationConnector } from "@/components/visual/investigation-connector";
import { Reveal } from "@/components/ui/reveal";

const MECHANISM_INPUTS = [
  "Company & Team Context",
  "Candidate Experiences",
  "Role Requirements",
];

const STEPS = [
  {
    number: "01",
    title: "Candidate Experience Signals",
    tag: "Step 01",
    status: "completed" as const,
    statusLabel: "reports indexed",
    heading: "Learn from people who already went through the process.",
    description:
      "Surfaces candidate-reported interview stages, recurring technical topics, and documented questions where publicly available.",
    accent: "neutral" as const,
  },
  {
    number: "02",
    title: "Company & Engineering Context",
    tag: "Step 02",
    status: "running" as const,
    statusLabel: "analyzing context",
    heading: "Understand what the team actually builds and values.",
    description:
      "Analyzes public engineering signals, technical priorities, and hiring-team context alongside your target role requirements.",
    accent: "emerald-active" as const,
  },
  {
    number: "03",
    title: "Evidence-Backed Ranking",
    tag: "Step 03",
    status: "fresh" as const,
    statusLabel: "ranked output",
    heading: "Focus your prep time where it counts.",
    description:
      "Machine-learning analysis connects the evidence to rank relevant interview questions and technical preparation priorities.",
    footnote:
      "Every finding clearly distinguishes documented facts from research-based inferences.",
    accent: "emerald" as const,
  },
];

export function WorkflowSection() {
  return (
    <Reveal
      id="how-it-works"
      className="relative border-b border-neutral-900 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Split editorial header + Mechanism flow */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex
              index="02"
              label="How It Works"
              tone="emerald"
              meta="Automated Investigation"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              You could research all of this yourself.{" "}
              <span className="text-emerald-400">But who has the time?</span>
            </h2>
            <div className="mt-5 space-y-3.5 max-w-2xl text-sm sm:text-base leading-relaxed">
              <p className="text-neutral-300">
                Proper interview preparation goes far beyond reading the job
                description. Understanding the company, its engineering
                environment, the hiring team, and candidate-reported interview
                experiences—then connecting every signal to your specific
                role—takes hours of manual digging.
              </p>
              <p className="text-neutral-400">
                <strong className="font-semibold text-white">
                  Interview KGB automates the entire investigation.
                </strong>{" "}
                Specialized AI agents gather and cross-reference public signals
                while machine-learning analysis surfaces recurring patterns and
                ranks the technical topics and questions most relevant to your
                interview.
              </p>
            </div>
          </div>

          {/* Clean 3-stage Mechanism Flow Diagram */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-neutral-800/90 bg-[#070809] p-5 sm:p-6">
              <div className="flex flex-col items-center text-center">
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

                <div className="rounded-md border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300">
                  Specialized AI Agents &amp; Machine-Learning Analysis
                </div>

                <span
                  aria-hidden="true"
                  className="my-2.5 font-mono text-sm text-emerald-400"
                >
                  ↓
                </span>

                <div className="rounded-md border border-emerald-400/40 bg-[#052e16]/70 px-4 py-1.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-white">
                  Evidence-Backed Interview Dossier
                </div>

                <p className="mt-3 text-xs text-neutral-400">
                  Questions prioritized according to their alignment with the
                  available research evidence.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Connected SVG signal bridge on desktop */}
        <div className="mt-10">
          <InvestigationConnector />
        </div>

        {/* 3-stage pipeline cards (horizontal on desktop, connected vertical rail on mobile) */}
        <div className="relative mt-2 grid gap-6 lg:grid-cols-3">
          {/* Mobile vertical progression rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-6 bottom-6 left-6 w-px bg-gradient-to-b from-neutral-700 via-emerald-500/60 to-emerald-400 lg:hidden"
          />

          {STEPS.map((step) => {
            const isCenter = step.accent === "emerald-active";
            const isOutput = step.accent === "emerald";

            return (
              <div
                key={step.number}
                className={`relative flex flex-col justify-between overflow-hidden rounded-xl border p-6 sm:p-7 transition-colors ${
                  isCenter
                    ? "border-emerald-500/35 bg-neutral-950 shadow-[0_0_40px_rgba(16,185,129,0.08)]"
                    : isOutput
                      ? "border-emerald-500/25 bg-neutral-950/80"
                      : "border-neutral-800/90 bg-neutral-950/60"
                }`}
              >
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-emerald-400/[0.07] to-transparent animate-scan-sweep"
                  />
                )}

                <div>
                  <div className="relative flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                          isCenter || isOutput
                            ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                            : "border-neutral-800 bg-neutral-900 text-neutral-200"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                          {step.tag}
                        </p>
                        <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-white">
                          {step.title}
                        </p>
                      </div>
                    </div>
                    <StatusIndicator
                      status={step.status}
                      label={step.statusLabel}
                    />
                  </div>

                  <h3 className="relative mt-5 text-lg font-semibold text-white leading-snug">
                    {step.heading}
                  </h3>

                  <p className="relative mt-3 text-sm leading-relaxed text-neutral-300">
                    {step.description}
                  </p>
                </div>

                {step.footnote && (
                  <p className="relative mt-5 border-t border-neutral-800/80 pt-3.5 font-mono text-[11px] leading-relaxed text-emerald-400/90">
                    {step.footnote}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Compact closing bar */}
        <div className="mt-10 rounded-xl border border-neutral-800/80 bg-neutral-950/80 px-6 py-4 text-center">
          <p className="text-sm sm:text-base font-medium text-neutral-200">
            Hours of manual research, condensed into one structured briefing.{" "}
            <span className="text-emerald-400">
              Know what deserves your preparation time before you walk in.
            </span>
          </p>
        </div>
      </div>
    </Reveal>
  );
}
