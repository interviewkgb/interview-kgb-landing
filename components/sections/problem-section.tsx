import { SectionIndex } from "@/components/brand/section-index";
import { ChaosPanel } from "@/components/visual/chaos-panel";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";

const PROBLEMS = [
  {
    number: "01",
    text: "You don't know what the interview rounds will actually look like.",
  },
  {
    number: "02",
    text: "You don't know which technical topics the engineering team cares about.",
  },
  {
    number: "03",
    text: "You don't know what previous candidates were asked.",
  },
  {
    number: "04",
    text: "You don't know whether to focus on algorithms, system design, architecture or practical coding.",
  },
  {
    number: "05",
    text: "You don't know what distinguishes a Senior Engineer from a Staff-level candidate at a particular company.",
  },
];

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
              index="01"
              label="The Problem"
              tone="crimson"
              meta="State A · Chaos"
            />

            <h2 className="heading-section mt-5 font-bold text-white">
              You&apos;re preparing for an interview.{" "}
              <span className="text-neutral-400">
                But what exactly are you preparing for?
              </span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-neutral-300 leading-relaxed">
              You&apos;ve spent years building software, solving production
              problems and developing your technical expertise. Yet the
              recruitment process often feels like a completely different game.
            </p>

            <ul className="mt-8 divide-y divide-neutral-800/70 border-y border-neutral-800/70">
              {PROBLEMS.map((problem) => (
                <li
                  key={problem.number}
                  className="flex items-start gap-3.5 py-3.5"
                >
                  <span className="mt-0.5 inline-flex h-6 w-7 shrink-0 items-center justify-center rounded border border-rose-500/25 bg-rose-500/10 font-mono text-[11px] font-semibold text-rose-400">
                    {problem.number}
                  </span>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    {problem.text}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm leading-relaxed text-neutral-400">
              So you do what everyone else does: search Google, ask ChatGPT,
              browse Glassdoor, read Reddit. Hours disappear into scattered
              information, generic advice and conflicting opinions.
            </p>

            <div className="mt-6 rounded-xl border-l-2 border-l-rose-500 border border-neutral-800/80 bg-neutral-950/80 p-5">
              <p className="text-base sm:text-lg font-semibold text-white">
                You shouldn&apos;t have to guess what to prepare for.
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
