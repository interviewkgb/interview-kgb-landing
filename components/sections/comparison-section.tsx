import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { Reveal } from "@/components/ui/reveal";

const COMPARISON_ROWS = [
  {
    index: "01",
    generic: "General interview suggestions",
    kgb: "Company-specific research",
  },
  {
    index: "02",
    generic: "Common technical questions",
    kgb: "Documented candidate experiences",
  },
  {
    index: "03",
    generic: "Broad preparation advice",
    kgb: "Role-specific investigation",
  },
  {
    index: "04",
    generic: "Scattered conversational output",
    kgb: "Structured intelligence dossier",
  },
  {
    index: "05",
    generic: "Requires manual research and organization",
    kgb: "Research organized around your upcoming interview",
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
            label="The Difference"
            tone="emerald"
            meta="Prompting vs. Investigation"
          />
          <h2 className="heading-section mt-5 font-bold text-white">
            ChatGPT generates suggestions.{" "}
            <span className="text-emerald-400">
              Interview KGB investigates the evidence.
            </span>
          </h2>
          <p className="mt-5 text-base sm:text-lg text-neutral-400 leading-relaxed">
            General-purpose AI can help you generate questions and practice
            answers. But preparing for a specific company requires more than
            asking for a generic Senior Software Engineer interview checklist.
          </p>
        </div>

        {/* Side-by-side architectural contrast */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {/* Generic preparation column (Crimson / Neutral friction accent) */}
          <div className="overflow-hidden rounded-2xl border border-neutral-800/90 bg-[#070709]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/80 bg-rose-500/[0.04] px-6 py-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-300">
                  Generic AI Chatbot &amp; Manual Tabs
                </p>
                <p className="mt-0.5 text-xs text-neutral-500">
                  Unverified prompts without company-specific evidence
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

          {/* Interview KGB column (Emerald structured dossier accent) */}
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
                  Source-attributed company &amp; role investigation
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
          The objective isn&apos;t to replace AI.{" "}
          <span className="text-white">
            It&apos;s to make interview preparation more informed, structured
            and specific.
          </span>
        </p>
      </div>
    </Reveal>
  );
}
