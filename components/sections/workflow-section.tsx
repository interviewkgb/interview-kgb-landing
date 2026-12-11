import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { InvestigationConnector } from "@/components/visual/investigation-connector";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    number: "01",
    title: "Candidate Experiences",
    tag: "Step 01",
    status: "completed" as const,
    statusLabel: "reports indexed",
    heading: "Learn from people who already went through the process.",
    description:
      "We investigate publicly available Glassdoor reviews, Reddit discussions and other candidate-reported interview accounts to identify reported questions, interview stages and recurring technical topics.",
    accent: "neutral" as const,
  },
  {
    number: "02",
    title: "Engineering Team Intelligence",
    tag: "Step 02",
    status: "running" as const,
    statusLabel: "analyzing footprint",
    heading: "Investigate the people behind the interview.",
    description:
      "We analyze publicly available professional profiles, engineering repositories, technical publications and talks to understand the hiring team's technical environment and priorities.",
    accent: "emerald-active" as const,
  },
  {
    number: "03",
    title: "Role-Specific Question Ranking",
    tag: "Step 03",
    status: "fresh" as const,
    statusLabel: "ranked output",
    heading: "Connect the evidence. Rank what deserves your attention.",
    description:
      "We combine candidate experiences, engineering signals and the job description to identify relevant topics and formulate targeted interview questions.",
    footnote:
      "Every finding makes clear what is documented, what is inferred and which sources support it.",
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
        {/* Split editorial header */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex
              index="02"
              label="The Interview Intelligence Engine"
              tone="emerald"
              meta="Chaos → Intelligence"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Not random guesses.{" "}
              <span className="text-emerald-400">
                Research-backed question ranking.
              </span>
            </h2>
          </div>
          <div className="space-y-3 lg:col-span-5">
            <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
              Interviewers work on real systems, solve real engineering problems
              and evaluate candidates against specific role requirements.
            </p>
            <p className="text-sm sm:text-base text-neutral-400 leading-relaxed">
              Their public engineering footprint and previous candidates&apos;
              experiences can reveal valuable signals about what matters in the
              interview. Interview KGB connects those signals automatically.
            </p>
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
      </div>
    </Reveal>
  );
}
