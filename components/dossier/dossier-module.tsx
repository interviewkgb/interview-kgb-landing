import type { DossierModule as DossierModuleData } from "@/data/dossier";
import { EvidenceBadge } from "@/components/visual/evidence-badge";
import { SourceReference } from "@/components/visual/source-reference";

export interface DossierModuleProps {
  module: DossierModuleData;
}

/**
 * Intelligence module card modeled after CompanyIntel.tsx in
 * rp-interviews-investigator/frontend/components/results/CompanyIntel.tsx.
 */
export function DossierModule({ module }: DossierModuleProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-4 transition-colors hover:border-neutral-700/80">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-5 items-center justify-center rounded-md border border-neutral-800 bg-neutral-900 px-1.5 font-mono text-[11px] font-semibold text-emerald-400">
              {module.number}
            </span>
            <h3 className="text-xs sm:text-sm font-semibold tracking-tight text-white">
              {module.title}
            </h3>
          </div>
          <EvidenceBadge grounding={module.grounding} />
        </div>

        <p className="mt-2 text-xs sm:text-sm text-neutral-300 leading-relaxed">
          {module.description}
        </p>
      </div>

      {module.sources.length > 0 && (
        <div className="mt-3 border-t border-neutral-800/60 pt-2.5">
          <SourceReference
            label="Sources:"
            sources={module.sources}
            expandable
          />
        </div>
      )}
    </article>
  );
}
