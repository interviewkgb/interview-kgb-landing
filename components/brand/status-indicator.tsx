import { cn } from "@/lib/utils";

export type InvestigationStatus =
  | "completed"
  | "fresh"
  | "running"
  | "conflict"
  | "outdated"
  | "partial"
  | "not_provided";

export interface StatusIndicatorProps {
  status: InvestigationStatus;
  label?: string;
  className?: string;
}

const STATUS_STYLES: Record<InvestigationStatus, string> = {
  completed: "bg-accent-brass/10 text-accent-brass border-accent-brass/25",
  fresh: "bg-accent-brass/10 text-accent-brass border-accent-brass/30",
  running: "bg-accent-crimson/10 text-accent-crimson-light border-accent-crimson/25",
  conflict: "bg-zinc-900/70 text-zinc-500 border-zinc-800/80",
  outdated: "bg-zinc-900/70 text-zinc-600 border-zinc-800/80",
  partial: "bg-amber-500/10 text-amber-300 border-amber-500/25",
  not_provided: "bg-neutral-900/70 text-neutral-500 border-neutral-800/80",
};

const DEFAULT_LABELS: Record<InvestigationStatus, string> = {
  completed: "completed",
  fresh: "Fresh",
  running: "scanning",
  conflict: "conflicting",
  outdated: "outdated",
  partial: "partial",
  not_provided: "not provided",
};

/**
 * Reuses the exact status badge grammar from rp-interviews-investigator's
 * BatchCards.tsx and ReportFreshnessBadge.tsx.
 */
export function StatusIndicator({
  status,
  label,
  className,
}: StatusIndicatorProps) {
  const showCheck = status === "completed";
  const showDot = status === "fresh" || status === "running";
  const showCross = status === "conflict" || status === "outdated";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium",
        STATUS_STYLES[status],
        className
      )}
    >
      {showCheck && (
        <span aria-hidden="true" className="text-[10px]">
          ✓
        </span>
      )}
      {showCross && (
        <span aria-hidden="true" className="text-[10px]">
          ✕
        </span>
      )}
      {showDot && (
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            status === "fresh" ? "bg-accent-brass" : "bg-accent-crimson"
          )}
        />
      )}
      <span>{label ?? DEFAULT_LABELS[status]}</span>
    </span>
  );
}
