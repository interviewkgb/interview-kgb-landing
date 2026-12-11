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
        "relative overflow-hidden rounded-2xl border border-neutral-800 bg-[#070708] shadow-[0_32px_100px_rgba(0,0,0,0.85)]",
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
