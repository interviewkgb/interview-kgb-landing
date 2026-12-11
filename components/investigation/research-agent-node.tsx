import type { ResearchAgentSpec } from "@/data/manual-research";
import { cn } from "@/lib/utils";

export interface ResearchAgentNodeProps {
  agent: ResearchAgentSpec;
  side?: "left" | "right";
}

/**
 * Individual specialized AI research agent node modeled after the agent cards
 * inside 5-interview-kgb.tsx (RealLiveProgressCore) and BatchCards.tsx.
 */
export function ResearchAgentNode({
  agent,
  side = "left",
}: ResearchAgentNodeProps) {
  return (
    <div className="group relative rounded-xl border border-emerald-500/20 bg-neutral-950/90 p-4 transition-colors hover:border-emerald-500/40">
      {/* Desktop lateral connection port */}
      <span
        aria-hidden="true"
        className={cn(
          "hidden lg:block absolute top-1/2 -translate-y-1/2 h-2.5 w-2.5 rounded-full border border-emerald-400/70 bg-[#052e16] shadow-[0_0_10px_rgba(52,211,153,0.65)]",
          side === "left" ? "-right-1.5" : "-left-1.5"
        )}
      />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-5 items-center rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 font-mono text-[10px] font-semibold text-emerald-300">
            {agent.code}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400">
            · active signal
          </span>
        </div>
        <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
      </div>

      <h4 className="mt-2.5 text-sm font-semibold text-white tracking-tight">
        {agent.name}
      </h4>

      <p className="mt-1 text-xs font-medium text-emerald-300/90">
        {agent.responsibility}
      </p>

      <p className="mt-2 text-xs text-neutral-400 leading-relaxed">
        {agent.description}
      </p>

      {/* Connected public source chips */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-neutral-800/70 pt-2.5">
        {agent.sources.map((src) => (
          <span
            key={src}
            className="rounded-full border border-neutral-800 bg-black/80 px-2 py-0.5 font-mono text-[10px] text-neutral-300"
          >
            {src}
          </span>
        ))}
        <span className="ml-auto font-mono text-[10px] text-emerald-400/90">
          → {agent.outputSignal}
        </span>
      </div>
    </div>
  );
}
