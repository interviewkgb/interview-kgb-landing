import { cn } from "@/lib/utils";

export interface DossierFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Outer application frame modeled on rp-interviews-investigator's dark
 * neutral-950 workspace shell and restrained emerald top accent illumination.
 */
export function DossierFrame({ children, className }: DossierFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-neutral-700/80 bg-[#070708] shadow-[0_0_0_1px_rgba(16,185,129,0.14),0_28px_90px_rgba(0,0,0,0.95),0_0_75px_rgba(16,185,129,0.13)]",
        className
      )}
    >
      {/* Subtle top hairline emerald edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/55 to-transparent"
      />
      {children}
    </div>
  );
}
