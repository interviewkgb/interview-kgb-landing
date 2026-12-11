import { DOSSIER_MODULES } from "@/data/dossier";
import { DossierModule } from "./dossier-module";

export function DossierPreview() {
  return (
    <div
      className="max-w-4xl mx-auto overflow-hidden border border-border rounded-2xl bg-black/60 shadow-[0_30px_100px_rgba(0,0,0,0.5)]"
    >
      {/* Dossier header. */}
      <div className="px-4 sm:px-7 py-6 border-b border-border/60 bg-black/40">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <span className="font-mono text-xs font-semibold tracking-widest text-accent-emerald uppercase">
            Intelligence Dossier
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-md border border-accent-emerald/40 bg-accent-emerald/10 px-3 py-1 font-mono text-[10px] font-semibold text-accent-emerald uppercase tracking-tighter">
            sample · illustrative
          </span>
        </div>
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-text-primary">
          Sample Case — Senior Full-Stack Engineer
        </h2>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-text-muted">
          <span className="flex items-center gap-1.5">
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent-emerald animate-pulse"
              aria-hidden="true"
            />
            Research complete
          </span>
          <span>5 modules · 12 sources</span>
          <span className="sm:ml-auto">Evidence-backed findings</span>
        </div>
      </div>

      {/* Dossier body: two-column module grid with ruled dividers. */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-4 sm:p-7">
        {DOSSIER_MODULES.map((module) => (
          <DossierModule key={module.number} module={module} />
        ))}
      </div>

      {/* Dossier footer. */}
      <div className="px-4 sm:px-7 py-5 border-t border-border/60 bg-black/30">
        <p className="text-xs font-mono text-text-muted">
          Findings are illustrative samples. Grounding labels distinguish
          direct evidence, inference and general knowledge; every finding is
          traced to identifiable sources in the full report.
        </p>
      </div>
    </div>
  );
}
