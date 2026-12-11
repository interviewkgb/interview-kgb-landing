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
  completed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  fresh: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  running: "bg-sky-500/10 text-sky-300 border-sky-500/25",
  conflict: "bg-rose-500/10 text-rose-400 border-rose-500/25",
  outdated: "bg-rose-500/10 text-rose-300 border-rose-500/25",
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
            status === "fresh" ? "bg-emerald-400" : "bg-sky-400"
          )}
        />
      )}
      <span>{label ?? DEFAULT_LABELS[status]}</span>
    </span>
  );
}
