import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const STEPS = [
  {
    number: "01",
    title: "Input",
    heading: "Tell Interview KGB what you're preparing for.",
    items: [
      "Company and business unit.",
      "Position and seniority.",
      "Job description or posting URL.",
      "Upcoming interview round or focus area, if known.",
    ],
  },
  {
    number: "02",
    title: "Investigation",
    heading: "Interview KGB researches relevant information across available sources.",
    items: [
      "Documented candidate interview experiences.",
      "Glassdoor reviews and candidate discussions.",
      "Reddit discussions and public web sources.",
      "Company engineering blogs and technical publications.",
      "Job descriptions and publicly available technology signals.",
    ],
  },
  {
    number: "03",
    title: "Dossier",
    heading: "Receive a structured briefing.",
    items: [
      "Company intelligence.",
      "Interview research.",
      "Technical topics.",
      "Preparation priorities.",
      "Questions to ask.",
    ],
  },
];

export function WorkflowSection() {
  return (
    <Reveal id="how-it-works" className="py-24 border-y border-border/40 bg-black/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="03 // THE INVESTIGATION PIPELINE"
          heading="From job posting to intelligence dossier."
        />

        <div className="mt-16 relative">
          {/* Connecting progression line. */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 bg-border" />

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((step) => (
              <div
                key={step.number}
                className="flex flex-col gap-4 rounded-xl border border-border bg-black/40 p-6 md:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="flex shrink-0 w-9 h-9 items-center justify-center rounded border border-border bg-black/60 font-mono text-xs font-bold text-text-primary">
                    {step.number}
                  </span>
                  <span className="font-mono text-xs font-semibold uppercase tracking-tighter text-text-secondary">
                    {step.title}
                  </span>
                </div>
                <p className="text-sm font-semibold text-text-primary">{step.heading}</p>
                <ul className="mt-2 space-y-2 text-sm text-text-secondary list-disc pl-5">
                  {step.items.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-border/60 pt-10 text-center lg:text-left">
          <p className="text-lg md:text-xl font-bold text-text-primary italic">
            Know what to investigate before they start evaluating you.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
