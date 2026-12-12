import { cn } from "@/lib/utils";

export interface DossierFrameProps {
  children: React.ReactNode;
  className?: string;
  topHighlightClassName?: string;
}

/**
 * Outer application frame modeled on rp-interviews-investigator's dark
 * neutral-950 workspace shell and restrained emerald top accent illumination.
 */
export function DossierFrame({
  children,
  className,
  topHighlightClassName,
}: DossierFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-sky-500/25 bg-[#070708] shadow-[0_0_0_1px_rgba(56,189,248,0.18),0_28px_90px_rgba(0,0,0,0.95),0_0_90px_rgba(14,165,233,0.22),0_0_140px_rgba(2,132,199,0.16)]",
        className
      )}
    >
      {/* Subtle top hairline emerald edge highlight */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/55 to-transparent",
          topHighlightClassName
        )}
      />
      {children}
    </div>
  );
}
