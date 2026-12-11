import { cn } from "@/lib/utils";

export type IntelligenceTone = "emerald" | "crimson" | "neutral";

export interface IntelligenceLabelProps {
  children: React.ReactNode;
  tone?: IntelligenceTone;
  withDot?: boolean;
  className?: string;
}

/**
 * Monospace intelligence kicker badge combining the Remotion kicker aesthetic
 * (sharedChaos.tsx / 6-interview-kgb.tsx) with rp-interviews-investigator's
 * restrained border and surface tokens.
 */
export function IntelligenceLabel({
  children,
  tone = "emerald",
  withDot = true,
  className,
}: IntelligenceLabelProps) {
  const toneStyles: Record<IntelligenceTone, string> = {
    emerald:
      "border-emerald-500/25 bg-emerald-500/10 text-emerald-400",
    crimson:
      "border-rose-500/30 bg-rose-500/10 text-rose-400",
    neutral:
      "border-neutral-800 bg-neutral-900/70 text-neutral-300",
  };

  const dotStyles: Record<IntelligenceTone, string> = {
    emerald: "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]",
    crimson: "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.75)]",
    neutral: "bg-neutral-400",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.18em]",
        toneStyles[tone],
        className
      )}
    >
      {withDot && (
        <span
          aria-hidden="true"
          className={cn("h-1.5 w-1.5 rounded-full shrink-0", dotStyles[tone])}
        />
      )}
      <span>{children}</span>
    </span>
  );
}
