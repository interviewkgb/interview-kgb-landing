import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { InvestigationConnector } from "@/components/visual/investigation-connector";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    number: "01",
    title: "Input",
    tag: "Opportunity Scope",
    status: "completed" as const,
    statusLabel: "configured",
    heading: "Tell Interview KGB what you're preparing for.",
    items: [
      "Company and business unit.",
      "Position and seniority.",
      "Job description or posting URL.",
      "Upcoming interview round or focus area, if known.",
    ],
    accent: "neutral" as const,
  },
  {
    number: "02",
    title: "Investigation",
    tag: "Multi-Source Sweep",
    status: "running" as const,
    statusLabel: "cross-referencing",
    heading:
      "Interview KGB researches relevant information across available sources.",
    items: [
      "Documented candidate interview experiences.",
      "Glassdoor reviews and candidate discussions.",
      "Reddit discussions and public web sources.",
      "Company engineering blogs and technical publications.",
      "Job descriptions and publicly available technology signals.",
    ],
    footnote:
      "Information availability varies by company. Findings are grounded in identifiable sources wherever possible.",
    accent: "emerald-active" as const,
  },
  {
    number: "03",
    title: "Dossier",
    tag: "Structured Output",
    status: "fresh" as const,
    statusLabel: "grounded brief",
    heading: "Receive a structured briefing.",
    items: [
      "Company intelligence.",
      "Interview research.",
      "Technical topics.",
      "Preparation priorities.",
      "Questions to ask.",
    ],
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
              label="The Investigation Pipeline"
              tone="emerald"
              meta="Chaos → Intelligence"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              From job posting to{" "}
              <span className="text-emerald-400">intelligence dossier.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-neutral-400 leading-relaxed">
              Instead of juggling dozens of unverified browser tabs, run one
              structured investigation tailored to your target company, role and
              upcoming round.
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
                className={`relative overflow-hidden rounded-xl border p-6 sm:p-7 transition-colors ${
                  isCenter
                    ? "border-emerald-500/35 bg-neutral-950 shadow-[0_0_40px_rgba(16,185,129,0.08)]"
                    : isOutput
                      ? "border-emerald-500/25 bg-neutral-950/80"
                      : "border-neutral-800/90 bg-neutral-950/60"
                }`}
              >
                {/* Subtle scanning line inside Stage 02 inspired by 5-interview-kgb.tsx */}
                {isCenter && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-emerald-400/[0.07] to-transparent animate-scan-sweep"
                  />
                )}

                <div className="relative flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border font-mono text-xs font-bold ${
                        isCenter || isOutput
                          ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                          : "border-neutral-800 bg-neutral-900 text-neutral-200"
                      }`}
                    >
                      {step.number}
                    </span>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
                        {step.title}
                      </p>
                      <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                        {step.tag}
                      </p>
                    </div>
                  </div>
                  <StatusIndicator
                    status={step.status}
                    label={step.statusLabel}
                  />
                </div>

                <p className="relative mt-5 text-base font-semibold text-neutral-100 leading-snug">
                  {step.heading}
                </p>

                <ul className="relative mt-4 space-y-2.5 text-sm text-neutral-300">
                  {step.items.map((item, index) => (
                    <li key={index} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isCenter || isOutput
                            ? "bg-emerald-400"
                            : "bg-neutral-500"
                        }`}
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                {step.footnote && (
                  <p className="relative mt-5 border-t border-neutral-800/80 pt-3.5 font-mono text-[11px] leading-relaxed text-neutral-500">
                    {step.footnote}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-neutral-800/80 bg-neutral-950/70 px-6 py-4">
          <p className="text-base sm:text-lg font-semibold text-white">
            Know what to investigate before they start evaluating you.
          </p>
          <span className="font-mono text-xs uppercase tracking-widest text-emerald-400">
            Evidence in · Grounded briefing out
          </span>
        </div>
      </div>
    </Reveal>
  );
}
