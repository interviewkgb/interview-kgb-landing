import { cn } from "@/lib/utils";

export interface StageBridgeConnectorProps {
  fromTone?: "crimson" | "emerald";
  label: string;
  className?: string;
}

/**
 * Vertical SVG + pill stage connector bridging:
 * Stage 01 (Manual Research) -> Stage 02 (Six AI Agents) -> Stage 03 (Dossier).
 */
export function AgentSourceConnector({
  fromTone = "crimson",
  label,
  className,
}: StageBridgeConnectorProps) {
  const strokeGradient =
    fromTone === "crimson"
      ? "linear-gradient(180deg, rgba(244,63,94,0.55) 0%, rgba(16,185,129,0.85) 100%)"
      : "linear-gradient(180deg, rgba(16,185,129,0.55) 0%, rgba(52,211,153,0.95) 100%)";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex flex-col items-center justify-center py-4 select-none",
        className
      )}
    >
      <div
        className="h-6 w-px"
        style={{ background: strokeGradient }}
      />
      <div className="my-1 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-[#060a08] px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.12)]">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        <span>{label}</span>
      </div>
      <div className="h-6 w-px bg-gradient-to-b from-emerald-400/80 to-emerald-500/30" />
    </div>
  );
}
