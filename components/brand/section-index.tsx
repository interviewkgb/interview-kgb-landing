import { cn } from "@/lib/utils";
import type { IntelligenceTone } from "./intelligence-label";

export interface SectionIndexProps {
  index: string;
  label: string;
  tone?: IntelligenceTone;
  meta?: string;
  className?: string;
}

/**
 * Editorial section index bar (e.g. "01 // THE PROBLEM") that establishes
 * section rhythm and hierarchy. Index numerals use Dossier Brass Gold as
 * authoritative classification metadata.
 */
export function SectionIndex({
  index,
  label,
  tone = "brass",
  meta,
  className,
}: SectionIndexProps) {
  const accentText: Record<IntelligenceTone, string> = {
    crimson: "text-accent-crimson-light",
    brass: "text-accent-brass",
    neutral: "text-neutral-300",
  };

  const indexBox: Record<IntelligenceTone, string> = {
    crimson: "border-accent-crimson/30 bg-accent-crimson/10 text-accent-crimson-light",
    brass: "border-accent-brass/25 bg-accent-brass/10 text-accent-brass",
    neutral: "border-neutral-800 bg-neutral-900 text-neutral-300",
  };

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em]",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex h-6 items-center justify-center rounded border px-2 font-semibold",
          indexBox[tone]
        )}
      >
        {index}
      </span>
      <span className={cn("font-semibold", accentText[tone])}>{label}</span>
      {meta && (
        <>
          <span aria-hidden="true" className="text-neutral-700">
            /
          </span>
          <span className="text-neutral-500 tracking-[0.14em]">{meta}</span>
        </>
      )}
    </div>
  );
}
