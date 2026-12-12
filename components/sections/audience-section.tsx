import { SectionIndex } from "@/components/brand/section-index";
import { Reveal } from "@/components/ui/reveal";

const AUDIENCE = [
  "Experienced engineers tired of answering the same generic technical questions.",
  "Developers frustrated by endless, poorly structured interview processes.",
  "Candidates preparing for companies with multiple technical and behavioral interview stages.",
  "Engineers targeting competitive international companies and higher-paying positions.",
  "Senior, Staff and Principal engineers who want to prepare strategically rather than spend countless hours studying everything.",
  "Developers who've experienced ghosting, vague rejection messages and zero actionable feedback — and want to take back control of their preparation.",
];

export function AudienceSection() {
  return (
    <Reveal
      id="who-it-s-for"
      className="border-b border-neutral-900 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <SectionIndex
              index="05"
              label="Who It's For"
              tone="neutral"
              meta="Experienced Engineers"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Built for engineers who&apos;ve had enough of broken hiring
              processes.
            </h2>
            <div className="mt-5 space-y-4 text-base sm:text-lg text-neutral-400 leading-relaxed">
              <p>
                You&apos;ve spent years building real software. Yet getting
                hired can feel like playing a game with rules nobody explains.
              </p>
              <p>
                Irrelevant technical questions. Seven rounds of interviews.
                Algorithm puzzles that have nothing to do with the job.
                Recruiters who disappear. Companies that never provide feedback.
              </p>
              <p>
                You shouldn&apos;t have to waste weeks preparing for questions
                that have little relevance to the work you&apos;d actually be
                doing.
              </p>
            </div>

            <div className="mt-8 border-l-2 border-accent-brass/60 pl-5">
              <p className="text-base sm:text-lg font-semibold text-white leading-snug">
                Interview KGB helps experienced engineers replace guesswork with
                company-specific interview intelligence.
              </p>
            </div>
          </div>

          {/* Right clean editorial index */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Ideal for
            </p>
            <ul className="divide-y divide-neutral-800/80 border-y border-neutral-800/80">
              {AUDIENCE.map((item, index) => (
                <li
                  key={index}
                  className="flex items-baseline gap-5 py-5 transition-colors hover:text-white"
                >
                  <span className="font-mono text-xs font-semibold text-accent-brass shrink-0">
                    0{index + 1}
                  </span>
                  <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base sm:text-lg font-semibold text-white">
              Stop preparing for every possible question.{" "}
              <span className="text-accent-crimson-light">
                Start investigating what actually matters.
              </span>
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
