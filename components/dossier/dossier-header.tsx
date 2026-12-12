import { DOSSIER_SAMPLE_META } from "@/data/dossier";

/**
 * Clean customer-facing briefing header for the sample Intelligence Dossier.
 */
export function DossierHeader() {
  return (
    <div className="border-b border-neutral-800/90 bg-neutral-950/90">
      {/* Top Briefing Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-neutral-800/80 px-5 py-2.5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            InterviewKGB
          </span>
          <span className="text-neutral-700">/</span>
          <span className="font-mono text-xs text-neutral-400">
            Intelligence Briefing
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-emerald-400"
            />
            Briefing Ready
          </span>
          <span className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            Sample · Illustrative
          </span>
        </div>
      </div>

      {/* Target Role Bar */}
      <div className="px-5 py-3 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2.5 rounded-lg border border-neutral-800/80 bg-black/70 px-3.5 py-2 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Target Role:
            </span>
            <span className="font-semibold text-white">
              {DOSSIER_SAMPLE_META.company}
            </span>
            <span className="text-neutral-600">·</span>
            <span className="text-neutral-300">{DOSSIER_SAMPLE_META.role}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
              Role Spec: ✓ Attached
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
