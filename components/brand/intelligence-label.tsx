import { cn } from "@/lib/utils";

export type IntelligenceTone = "crimson" | "brass" | "neutral";

export interface IntelligenceLabelProps {
  children: React.ReactNode;
  tone?: IntelligenceTone;
  withDot?: boolean;
  className?: string;
}

/**
 * Monospace intelligence kicker badge combining the Remotion kicker aesthetic
 * (sharedChaos.tsx / 6-interview-kgb.tsx) with the noir dossier palette:
 * Noir Crimson for signal, Dossier Brass Gold for authoritative metadata.
 */
export function IntelligenceLabel({
  children,
  tone = "brass",
  withDot = true,
  className,
}: IntelligenceLabelProps) {
  const toneStyles: Record<IntelligenceTone, string> = {
    crimson:
      "border-accent-crimson/30 bg-accent-crimson/10 text-accent-crimson-light",
    brass:
      "border-accent-brass/25 bg-accent-brass/10 text-accent-brass",
    neutral:
      "border-neutral-800 bg-neutral-900/70 text-neutral-300",
  };

  const dotStyles: Record<IntelligenceTone, string> = {
    crimson: "bg-accent-crimson shadow-[0_0_8px_rgba(225,29,46,0.75)]",
    brass: "bg-accent-brass shadow-[0_0_8px_rgba(212,184,120,0.6)]",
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
