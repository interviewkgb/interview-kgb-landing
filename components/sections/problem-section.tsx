import { SectionIndex } from "@/components/brand/section-index";
import { ChaosPanel } from "@/components/visual/chaos-panel";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";

export function ProblemSection() {
  return (
    <Reveal
      id="the-problem"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#050505] py-24 lg:py-32"
    >
      <GridBackground tone="crimson" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14 items-start">
          {/* Editorial Problem Narrative */}
          <div className="lg:col-span-5">
            <SectionIndex
              index="03"
              label="The Problem"
              tone="crimson"
              meta="Preparation Blind Spots"
            />

            <h2 className="heading-section mt-5 font-bold text-white">
              You&apos;re practicing answers.{" "}
              <span className="text-neutral-400">
                But are you practicing for the right questions?
              </span>
            </h2>

            <div className="mt-6 space-y-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
              <p>
                Dozens of browser tabs open. One review says System Design.
                Another thread says algorithms. Generic AI gives you the same
                50-question list every other candidate gets.
              </p>
              <p className="text-neutral-400">
                Properly investigating a company, its engineering team, and past
                candidate experiences takes hours of manual digging—and most
                engineers still walk into the room guessing what actually
                matters.
              </p>
            </div>

            <div className="mt-8 rounded-xl border-l-2 border-l-rose-500 border border-neutral-800/80 bg-neutral-950/80 p-5 sm:p-6">
              <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                The problem isn&apos;t your engineering skill. It&apos;s
                preparing without real intelligence on the company interviewing
                you.
              </p>
            </div>
          </div>

          {/* Layered Browser-Window Chaos Composition */}
          <div className="lg:col-span-7">
            <ChaosPanel />
          </div>
        </div>
      </div>
    </Reveal>
  );
}
