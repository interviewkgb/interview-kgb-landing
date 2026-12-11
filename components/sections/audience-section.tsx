import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const AUDIENCE = [
  "Experienced engineers pursuing international opportunities.",
  "Senior developers preparing for technical and architectural interviews.",
  "Full-stack and backend engineers targeting modern engineering teams.",
  "Engineers moving toward Staff, Principal or technical leadership positions.",
  "Candidates who want to understand a company's expectations before investing hours in preparation.",
];

export function AudienceSection() {
  return (
    <Reveal id="who-it-s-for" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="06 // WHO IT'S FOR"
          heading="Built for engineers who already know how to build software."
          description={
            <>
              Interview KGB is designed primarily for mid-to-senior software
              engineers who want to prepare strategically for competitive
              hiring processes.
            </>
          }
        />

        <div className="mt-16 space-y-4 text-sm text-text-secondary leading-relaxed list-disc pl-6">
          {AUDIENCE.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </div>

        <div className="mt-16 border border-border rounded-xl bg-black/40 p-8 text-center md:p-12 md:text-left">
          <p className="text-lg md:text-xl font-bold text-text-primary italic">
            Not another beginner coding course. Not another generic question
            bank.
          </p>
          <p className="mt-3 text-lg text-text-secondary leading-relaxed">
            An intelligence tool for people who take their careers seriously.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
