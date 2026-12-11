import { cn } from "@/lib/utils";
import { GROUNDING_LABELS } from "@/data/dossier";
import type { DossierModule } from "@/data/dossier";
import { ResearchSource } from "./research-source";

const GROUNDING_STYLES: Record<DossierModule["grounding"], string> = {
  direct_evidence:
    "bg-accent-emerald-soft text-accent-emerald border border-accent-emerald-border",
  inferred: "bg-surface-elevated text-text-secondary border border-border",
  general_knowledge: "bg-surface-elevated text-text-secondary border border-border",
};

export interface DossierModuleProps {
  module: DossierModule;
}

export function DossierModule({ module }: DossierModuleProps) {
  const groundingStyle = GROUNDING_STYLES[module.grounding];

  return (
    <div className="overflow-hidden border border-border rounded-xl bg-black/40">
      <div className="px-5 py-4 border-b border-border/60 bg-black/20">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <span className="flex h-6 items-center rounded-md border border-border bg-surface px-2 font-mono text-xs font-semibold text-text-secondary">
            {module.number}
          </span>
          <span className={cn("inline-flex items-center rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-tighter", groundingStyle)}>
            {GROUNDING_LABELS[module.grounding]}
          </span>
        </div>
        <h3 className="text-base font-semibold text-text-primary tracking-tight">
          {module.title}
        </h3>
      </div>
      <div className="px-5 py-4">
        <p className="text-sm text-text-secondary leading-relaxed">
          {module.description}
        </p>
        <div className={cn("mt-4 flex flex-wrap gap-2")}>
          {module.sources.map((source, index) => (
            <ResearchSource
              key={index}
              label={source.label}
              domain={source.domain}
              kind={source.kind}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
