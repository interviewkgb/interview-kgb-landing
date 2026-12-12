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
  const isCritical = module.emphasis === "critical";

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-4 transition-colors ${
        isCritical
          ? "border-[#E11D2E]/45 bg-[#15080B]/90 hover:border-[#E11D2E]/65"
          : "border-neutral-800/80 bg-neutral-950/70 hover:border-neutral-700/80"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-5 items-center justify-center rounded-md border px-1.5 font-mono text-[11px] font-semibold ${
                isCritical
                  ? "border-[#E11D2E]/45 bg-[#E11D2E]/15 text-[#D4B878]"
                  : "border-neutral-800 bg-neutral-900 text-accent-brass"
              }`}
            >
              {module.number}
            </span>
            {module.category && (
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-neutral-400">
                {module.category}
              </span>
            )}
          </div>
          <EvidenceBadge grounding={module.grounding} />
        </div>

        <h3
          className={`mt-2.5 text-xs sm:text-sm font-semibold tracking-tight ${
            isCritical ? "font-mono uppercase tracking-[0.06em] text-white" : "text-white"
          }`}
        >
          {module.title}
        </h3>

        {module.prepValue && (
          <p
            className={`mt-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] ${
              isCritical ? "text-[#D4B878]" : "text-accent-brass/90"
            }`}
          >
            {module.prepValue}
          </p>
        )}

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
            compact
          />
        </div>
      )}
    </article>
  );
}
