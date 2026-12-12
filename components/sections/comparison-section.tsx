import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { Reveal } from "@/components/ui/reveal";

const COMPARISON_ROWS = [
  {
    index: "01",
    generic: "Broad, generic interview questions.",
    kgb: "Company- and role-specific interview intelligence.",
  },
  {
    index: "02",
    generic: "No awareness of past candidate loops.",
    kgb: "Insights from candidate-reported interview experiences.",
  },
  {
    index: "03",
    generic: "Zero visibility into the engineering team.",
    kgb: "Context on the company's engineering environment & priorities.",
  },
  {
    index: "04",
    generic: "Unranked lists you have to verify manually.",
    kgb: "Ranked preparation priorities backed by supporting evidence.",
  },
];

export function ComparisonSection() {
  return (
    <Reveal
      id="the-difference"
      className="border-b border-neutral-900 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionIndex
            index="04"
            label="Generic AI vs. Interview KGB"
            tone="emerald"
            meta="Why Specific Research Wins"
          />
          <h2 className="heading-section mt-5 font-bold text-white">
            ChatGPT gives you questions.{" "}
            <span className="text-emerald-400">
              Interview KGB investigates the company.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-neutral-400 leading-relaxed">
            Generic AI can produce plausible interview questions for almost any
            role. But knowing the company, the engineering team and the
            recruitment history gives your preparation a more specific
            foundation.
          </p>
        </div>

        {/* Side-by-side architectural contrast */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Generic AI column */}
          <div className="overflow-hidden rounded-2xl border border-neutral-800/90 bg-[#070709]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 bg-rose-500/[0.04] px-6 py-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                  Generic AI
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Plausible suggestions without company-specific evidence
                </p>
              </div>
              <StatusIndicator status="conflict" label="ungrounded" />
            </div>

            <ul className="divide-y divide-neutral-800/70 px-6">
              {COMPARISON_ROWS.map((row) => (
                <li
                  key={`generic-${row.index}`}
                  className="flex items-center gap-3.5 py-4 text-sm text-neutral-400"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-rose-500/25 bg-rose-500/10 font-mono text-xs text-rose-400"
                  >
                    ✕
                  </span>
                  <span>{row.generic}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interview KGB column */}
          <div className="relative overflow-hidden rounded-2xl border border-emerald-500/30 bg-neutral-950/90 shadow-[0_0_50px_rgba(16,185,129,0.07)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-emerald-500/20 bg-emerald-500/[0.05] px-6 py-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                  Interview KGB
                </p>
                <p className="mt-0.5 text-xs text-neutral-400">
                  Source-supported company &amp; engineering team investigation
                </p>
              </div>
              <StatusIndicator status="completed" label="evidence-backed" />
            </div>

            <ul className="divide-y divide-neutral-800/70 px-6">
              {COMPARISON_ROWS.map((row) => (
                <li
                  key={`kgb-${row.index}`}
                  className="flex items-center gap-3.5 py-4 text-sm font-medium text-neutral-100"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded border border-emerald-500/30 bg-emerald-500/10 font-mono text-xs text-emerald-400"
                  >
                    ✓
                  </span>
                  <span>{row.kgb}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-10 text-base sm:text-lg font-medium text-neutral-300">
          The goal isn&apos;t to replace AI.{" "}
          <span className="text-white">
            It&apos;s to give your preparation a better research foundation.
          </span>
        </p>
      </div>
    </Reveal>
  );
}
