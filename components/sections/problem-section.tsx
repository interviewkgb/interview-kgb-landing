import { SectionHeading } from "@/components/ui/section-heading";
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
    <Reveal id="the-problem" className="py-24 border-y border-border/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="01 // THE PROBLEM"
          heading="You're preparing for an interview. But what exactly are you preparing for?"
          description={
            <>
              You&apos;ve spent years building software, solving production problems
              and developing your technical expertise. Yet the recruitment
              process often feels like a completely different game.
            </>
          }
        />

        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            {PROBLEMS.map((problem) => (
              <div
                key={problem.number}
                className="flex gap-4 [&:hover]:text-text-primary transition-colors"
              >
                <span className="flex shrink-0 w-8 items-center justify-center rounded-md border border-border bg-black/40 font-mono text-xs font-semibold text-text-secondary">
                  {problem.number}
                </span>
                <p className="text-sm leading-relaxed text-text-secondary">{problem.text}</p>
              </div>
            ))}
          </div>

          <div className="border border-border rounded-xl bg-black/40 p-6 md:p-8">
            <p className="mb-3 text-sm font-semibold text-text-secondary uppercase tracking-tighter">
              Closing statement
            </p>
            <p className="text-lg md:text-xl font-semibold text-text-primary leading-relaxed italic">
              You shouldn&apos;t have to guess what to prepare for.
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
