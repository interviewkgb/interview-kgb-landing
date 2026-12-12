import type { DossierSampleQuestion } from "@/data/dossier";
import { EvidenceBadge } from "@/components/visual/evidence-badge";
import { SourceReference } from "@/components/visual/source-reference";

export interface DossierFindingProps {
  question: DossierSampleQuestion;
}

/**
 * Ranked interview question card modeled directly after QuestionCard.tsx in
 * rp-interviews-investigator and 6-interview-kgb.tsx.
 */
export function DossierFinding({ question }: DossierFindingProps) {
  const rankLabel = String(question.rank).padStart(2, "0");

  return (
    <li className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-5 transition-colors hover:border-neutral-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-sm font-semibold text-emerald-400">
            {rankLabel}
          </span>
          <span className="text-sm font-semibold text-white">
            — {question.title}
          </span>
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            {question.priorityBadge}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[11px] text-neutral-400">
            {question.alignmentLabel}
          </span>
          <EvidenceBadge grounding={question.grounding} />
        </div>
      </div>

      <p className="mt-3 text-sm font-medium leading-relaxed text-neutral-100">
        {question.text}
      </p>

      {question.evidenceSummary && (
        <p className="mt-2 text-xs leading-relaxed text-neutral-400">
          <span className="font-mono uppercase tracking-wider text-neutral-500">
            Evidence:{" "}
          </span>
          {question.evidenceSummary}
        </p>
      )}

      {question.sources.length > 0 && (
        <div className="mt-3.5 border-t border-neutral-800/60 pt-2.5">
          <SourceReference
            label="Sources:"
            sources={question.sources}
            expandable
          />
        </div>
      )}
    </li>
  );
}
