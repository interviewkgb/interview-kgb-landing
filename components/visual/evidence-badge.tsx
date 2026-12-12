import { cn } from "@/lib/utils";
import { GROUNDING_LABELS, type Grounding } from "@/data/dossier";

/**
 * Exact grounding badge patterns extracted from
 * rp-interviews-investigator/frontend/components/results/CompanyIntel.tsx
 * and QuestionCard.tsx.
 */
export const GROUNDING_BADGE_STYLES: Record<Grounding, string> = {
  direct_evidence:
    "bg-accent-brass/10 text-accent-brass border border-accent-brass/25",
  inferred:
    "bg-neutral-900/80 text-neutral-400 border border-neutral-800",
  general_knowledge:
    "bg-neutral-900/80 text-neutral-400 border border-neutral-800",
};

export interface EvidenceBadgeProps {
  grounding: Grounding;
  showCode?: boolean;
  className?: string;
}

export function EvidenceBadge({
  grounding,
  showCode = false,
  className,
}: EvidenceBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        GROUNDING_BADGE_STYLES[grounding],
        className
      )}
    >
      <span>{GROUNDING_LABELS[grounding]}</span>
      {showCode && (
        <span className="font-mono text-[10px] opacity-70">{grounding}</span>
      )}
    </span>
  );
}
