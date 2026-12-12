import type { DossierSampleQuestion } from "@/data/dossier";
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
  const isHighPriority = question.priorityBadge === "HIGH PRIORITY";

  return (
    <li className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-3.5 sm:p-4 transition-colors hover:border-neutral-700/80">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-xs sm:text-sm font-semibold text-accent-brass">
            {rankLabel}
          </span>
          <span className="text-xs sm:text-sm font-semibold text-white">
            — {question.title}
          </span>
          <span
            className={
              isHighPriority
                ? "inline-flex items-center rounded-full border border-accent-crimson/30 bg-accent-crimson/10 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-crimson-light"
                : "inline-flex items-center rounded-full border border-neutral-800 bg-neutral-900/80 px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400"
            }
          >
            {question.priorityBadge}
          </span>
        </div>

        <span className="rounded-md border border-neutral-800 bg-neutral-900/80 px-2 py-0.5 font-mono text-[10.5px] text-neutral-400">
          {question.alignmentLabel}
        </span>
      </div>

      <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed text-neutral-100">
        {question.text}
      </p>

      {question.evidenceSummary && (
        <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-neutral-400">
          <span className="font-mono uppercase tracking-wider text-neutral-500">
            Evidence:{" "}
          </span>
          {question.evidenceSummary}
        </p>
      )}

      {question.sources.length > 0 && (
        <div className="mt-2.5 border-t border-neutral-800/60 pt-2">
          <SourceReference
            label="Sources:"
            sources={question.sources}
            expandable
            compact
          />
        </div>
      )}
    </li>
  );
}
