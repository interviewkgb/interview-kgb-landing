import { RESEARCH_AGENTS } from "@/data/manual-research";
import { SectionIndex } from "@/components/brand/section-index";
import { GridBackground } from "@/components/visual/grid-background";
import { ResearchAgentNode } from "./research-agent-node";
import { InvestigationSynthesis } from "./investigation-synthesis";

/**
 * STAGE 02 — SIX SPECIALIZED AI RESEARCH AGENTS
 *
 * Connected research network inspired by 5-interview-kgb.tsx:
 * Left 3 agents + Right 3 agents connected via SVG signal paths into the
 * central InterviewKGB Synthesis Hub.
 */
export function AgentNetwork() {
  const leftAgents = RESEARCH_AGENTS.slice(0, 3);
  const rightAgents = RESEARCH_AGENTS.slice(3, 6);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-[#050806] p-5 sm:p-8 lg:p-10 shadow-[0_28px_90px_rgba(0,0,0,0.8)]">
      <GridBackground tone="emerald" size={48} withSpotlight />

      <div className="relative">
        <div className="max-w-3xl">
          <SectionIndex
            index="02"
            label="Automated Investigation"
            tone="emerald"
            meta="Six Specialized AI Research Agents"
          />
          <h3 className="heading-subsection mt-4 font-bold text-white">
            Six specialized agents.{" "}
            <span className="text-emerald-400">
              One coordinated investigation.
            </span>
          </h3>
          <p className="mt-3 text-sm sm:text-base text-neutral-300 leading-relaxed">
            Interview KGB deploys specialized research agents to investigate
            different parts of the hiring process, collect relevant signals and
            bring their findings together.
          </p>
        </div>

        {/* Connected Network Canvas */}
        <div className="relative mt-8 lg:mt-10">
          {/* Desktop SVG Signal Wires connecting Left 3 Agents & Right 3 Agents to Center Hub */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 520"
            fill="none"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden lg:block h-full w-full"
          >
            <defs>
              <linearGradient
                id="kgb-agent-wire-left"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.95" />
              </linearGradient>
              <linearGradient
                id="kgb-agent-wire-right"
                x1="100%"
                y1="0%"
                x2="0%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#10b981" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#34d399" stopOpacity="0.95" />
              </linearGradient>
            </defs>

            {/* Left agent wires converging to center hub */}
            <path
              d="M 390 88 C 415 88, 415 215, 442 215"
              stroke="url(#kgb-agent-wire-left)"
              strokeWidth="1.75"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
            <path
              d="M 390 260 L 442 260"
              stroke="url(#kgb-agent-wire-left)"
              strokeWidth="2"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
            <path
              d="M 390 432 C 415 432, 415 305, 442 305"
              stroke="url(#kgb-agent-wire-left)"
              strokeWidth="1.75"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />

            {/* Right agent wires converging to center hub */}
            <path
              d="M 810 88 C 785 88, 785 215, 758 215"
              stroke="url(#kgb-agent-wire-right)"
              strokeWidth="1.75"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
            <path
              d="M 810 260 L 758 260"
              stroke="url(#kgb-agent-wire-right)"
              strokeWidth="2"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
            <path
              d="M 810 432 C 785 432, 785 305, 758 305"
              stroke="url(#kgb-agent-wire-right)"
              strokeWidth="1.75"
              strokeDasharray="5 7"
              className="animate-signal-dash"
            />
          </svg>

          <div className="relative grid gap-6 lg:grid-cols-12 lg:gap-10 items-stretch">
            {/* Left 3 Agents */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              {leftAgents.map((agent) => (
                <ResearchAgentNode key={agent.code} agent={agent} side="left" />
              ))}
            </div>

            {/* Center Synthesis Hub */}
            <div className="lg:col-span-4">
              <InvestigationSynthesis />
            </div>

            {/* Right 3 Agents */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-4">
              {rightAgents.map((agent) => (
                <ResearchAgentNode
                  key={agent.code}
                  agent={agent}
                  side="right"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
