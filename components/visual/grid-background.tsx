import { cn } from "@/lib/utils";

export type GridTone = "neutral" | "crimson" | "brass";

export interface GridBackgroundProps {
  tone?: GridTone;
  size?: number;
  withSpotlight?: boolean;
  className?: string;
}

/**
 * Architectural grid & vignette backdrop adapted from the Remotion compositions
 * (GridBackground.tsx, Vignette.tsx, sharedChaos.tsx, 8-interview-kgb.tsx).
 * Pure CSS, server-rendered, zero runtime cost. Noir Crimson / Brass Gold
 * spotlights lift the obsidian canvas without touching layout.
 */
export function GridBackground({
  tone = "neutral",
  size = 64,
  withSpotlight = true,
  className,
}: GridBackgroundProps) {
  const lineColor: Record<GridTone, string> = {
    neutral: "rgba(255, 255, 255, 0.032)",
    crimson: "rgba(225, 29, 46, 0.05)",
    brass: "rgba(212, 184, 120, 0.045)",
  };

  const spotlight: Record<GridTone, string> = {
    neutral:
      "radial-gradient(ellipse 65% 48% at 50% 35%, rgba(255, 255, 255, 0.045) 0%, transparent 72%)",
    crimson:
      "radial-gradient(ellipse 66% 52% at 58% 45%, rgba(225, 29, 46, 0.11) 0%, rgba(225, 29, 46, 0.03) 42%, transparent 72%)",
    brass:
      "radial-gradient(ellipse 68% 50% at 50% 38%, rgba(212, 184, 120, 0.08) 0%, rgba(212, 184, 120, 0.02) 42%, transparent 72%)",
  };

  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      {withSpotlight && (
        <div
          className="absolute inset-0"
          style={{ background: spotlight[tone] }}
        />
      )}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(${lineColor[tone]} 1px, transparent 1px), linear-gradient(90deg, ${lineColor[tone]} 1px, transparent 1px)`,
          backgroundSize: `${size}px ${size}px`,
          maskImage:
            "radial-gradient(ellipse 82% 78% at 50% 50%, #000 32%, transparent 94%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 82% 78% at 50% 50%, #000 32%, transparent 94%)",
        }}
      />
    </div>
  );
}
