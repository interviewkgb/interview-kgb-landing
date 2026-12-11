import { RESEARCH_AGENTS } from "@/data/manual-research";

/**
 * Central Interview KGB synthesis hub where all six specialized research
 * streams converge into one structured intelligence dossier.
 */
export function InvestigationSynthesis() {
  return (
    <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-emerald-500/35 bg-gradient-to-b from-[#0b120e] via-[#080a09] to-[#060707] p-5 sm:p-6 shadow-[0_24px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(16,185,129,0.12)]">
      {/* Controlled scanning beam inspired by 5-interview-kgb.tsx */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-emerald-400/[0.08] to-transparent animate-scan-sweep"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-2 border-b border-emerald-500/20 pb-3.5">
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.9)]"
            />
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300">
              InterviewKGB · Synthesis Hub
            </span>
          </div>
          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
            6 Agents Connected
          </span>
        </div>

        <h4 className="mt-4 text-lg font-bold tracking-tight text-white">
          Cross-Reference &amp; Synthesize
        </h4>
        <p className="mt-1.5 text-xs text-neutral-300 leading-relaxed">
          Findings from all six research streams are deduplicated, grounded in
          identifiable public sources and organized by role relevance.
        </p>

        {/* Converging agent stream checklist */}
        <ul className="mt-5 space-y-2">
          {RESEARCH_AGENTS.map((agent) => (
            <li
              key={agent.code}
              className="flex items-center justify-between gap-2 rounded-lg border border-neutral-800/90 bg-black/60 px-3 py-2 text-xs"
            >
              <span className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-[10px] font-semibold text-emerald-400 shrink-0">
                  {agent.number}
                </span>
                <span className="truncate text-neutral-200 font-medium">
                  {agent.name.replace(" Agent", "")}
                </span>
              </span>
              <span className="shrink-0 font-mono text-[10px] text-emerald-400">
                ✓ linked
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-5 border-t border-emerald-500/20 pt-3.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider">
          <span className="text-neutral-400">Grounding Check</span>
          <span className="text-emerald-400">Documented vs. Inferred</span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-neutral-900">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-300" />
        </div>
      </div>
    </div>
  );
}
