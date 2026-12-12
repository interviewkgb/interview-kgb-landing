import type { DossierDataset } from "@/data/dossier";

export interface DossierHeaderProps {
  meta: DossierDataset["meta"];
  onReplay?: () => void;
}

/**
 * Clean customer-facing briefing header for the sample Intelligence Dossier.
 */
export function DossierHeader({ meta, onReplay }: DossierHeaderProps) {
  return (
    <div className="bg-neutral-950/90">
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
          <span className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900/80 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400">
            DEMO · PUBLIC SIGNALS ONLY
          </span>
          {onReplay && (
            <button
              type="button"
              onClick={onReplay}
              className="inline-flex items-center gap-1 rounded-md border border-neutral-800 bg-neutral-900/90 px-2.5 py-0.5 font-mono text-[10px] font-medium text-neutral-300 transition-colors hover:border-emerald-500/40 hover:text-emerald-300 cursor-pointer"
            >
              <span aria-hidden="true">↺</span>
              <span>Replay Demo</span>
            </button>
          )}
        </div>
      </div>

      {/* Unboxed Target Role Header */}
      <div className="border-b border-neutral-800/70 px-5 py-4 sm:px-8">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
            <a
              href={meta.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-1.5 transition-colors hover:text-emerald-300"
            >
              <span>{meta.company}</span>
              <span
                aria-hidden="true"
                className="font-mono text-sm text-neutral-400"
              >
                ↗
              </span>
            </a>
          </h1>
          <span className="text-neutral-700" aria-hidden="true">
            /
          </span>
          <span className="text-sm sm:text-base font-medium text-emerald-400/85">
            {meta.role}
          </span>
        </div>
      </div>
    </div>
  );
}
