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
 * section rhythm and hierarchy without repeating centered boilerplate.
 */
export function SectionIndex({
  index,
  label,
  tone = "emerald",
  meta,
  className,
}: SectionIndexProps) {
  const accentText: Record<IntelligenceTone, string> = {
    emerald: "text-emerald-400",
    crimson: "text-rose-400",
    neutral: "text-neutral-300",
  };

  const indexBox: Record<IntelligenceTone, string> = {
    emerald: "border-emerald-500/25 bg-emerald-500/10 text-emerald-300",
    crimson: "border-rose-500/30 bg-rose-500/10 text-rose-300",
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
