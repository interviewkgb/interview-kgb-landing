import { cn } from "@/lib/utils";

export interface DossierFrameProps {
  children: React.ReactNode;
  className?: string;
  topHighlightClassName?: string;
  animatedBorder?: boolean;
}

/**
 * Razor-thin surveillance corner reticles (┌ ┐ └ ┘). Purely decorative,
 * pointer-events-none and absolutely positioned — zero padding/layout impact.
 */
export function DossierCornerReticles({ className }: { className?: string }) {
  const corner =
    "pointer-events-none absolute h-2 w-2 border-accent-brass/40";
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-2 z-10", className)}
    >
      <span className={cn(corner, "left-0 top-0 border-l border-t")} />
      <span className={cn(corner, "right-0 top-0 border-r border-t")} />
      <span className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span className={cn(corner, "bottom-0 right-0 border-b border-r")} />
    </div>
  );
}

/**
 * Outer application frame modeled on rp-interviews-investigator's dark
 * carbon workspace shell with a restrained Noir Crimson specular top edge.
 */
export function DossierFrame({
  children,
  className,
  topHighlightClassName,
  animatedBorder = false,
}: DossierFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl border border-accent-crimson/20 bg-[#070708] shadow-[0_0_0_1px_rgba(225,29,46,0.14),0_28px_90px_rgba(0,0,0,0.95),0_0_90px_rgba(225,29,46,0.14),0_0_140px_rgba(225,29,46,0.08)]",
        className
      )}
    >
      {/* Subtle top hairline Noir Crimson specular light catch */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-crimson/60 to-transparent",
          topHighlightClassName
        )}
      />
      <DossierCornerReticles />
      {animatedBorder && (
        <div aria-hidden="true" className="demo-animated-border" />
      )}
      {children}
    </div>
  );
}
