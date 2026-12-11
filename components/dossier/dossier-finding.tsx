import type { DossierSampleQuestion } from "@/data/dossier";
import { EvidenceBadge } from "@/components/visual/evidence-badge";
import { SourceReference } from "@/components/visual/source-reference";

export interface DossierFindingProps {
  question: DossierSampleQuestion;
}

/**
 * Ranked interview question card modeled directly after QuestionCard.tsx in
 * rp-interviews-investigator/frontend/components/results/QuestionCard.tsx.
 */
export function DossierFinding({ question }: DossierFindingProps) {
  return (
    <li className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-5 transition-colors hover:border-neutral-700/80">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="font-mono text-sm font-semibold text-emerald-400">
            #{question.rank}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            {question.category}
          </span>
        </div>

        <EvidenceBadge grounding={question.grounding} showCode />
      </div>

      <p className="mt-2.5 text-sm font-medium leading-relaxed text-neutral-100">
        {question.text}
      </p>

      <p className="mt-2 text-xs leading-relaxed text-neutral-400">
        {question.reasoning}
      </p>

      {question.sources.length > 0 && (
        <div className="mt-3.5 border-t border-neutral-800/60 pt-2.5">
          <SourceReference
            label="Prompted by:"
            sources={question.sources}
            expandable
          />
        </div>
      )}
    </li>
  );
}
