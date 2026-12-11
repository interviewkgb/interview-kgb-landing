import { SectionIndex } from "@/components/brand/section-index";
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
    <Reveal
      id="who-it-s-for"
      className="border-b border-neutral-900 bg-black py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-start">
          {/* Left editorial column */}
          <div className="lg:col-span-5">
            <SectionIndex
              index="06"
              label="Who It's For"
              tone="neutral"
              meta="Candidate Profile"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Built for engineers who already know how to build software.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-neutral-400 leading-relaxed">
              Interview KGB is designed primarily for mid-to-senior software
              engineers who want to prepare strategically for competitive hiring
              processes.
            </p>

            <div className="mt-8 border-l-2 border-emerald-400 pl-5">
              <p className="text-lg font-semibold text-white leading-snug">
                Not another beginner coding course. Not another generic question
                bank.
              </p>
              <p className="mt-2 text-base text-neutral-400">
                An intelligence tool for people who take their careers
                seriously.
              </p>
            </div>
          </div>

          {/* Right clean editorial index — zero decorative dashboard clutter */}
          <div className="lg:col-span-7">
            <p className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500">
              Especially useful for
            </p>
            <ul className="divide-y divide-neutral-800/80 border-y border-neutral-800/80">
              {AUDIENCE.map((item, index) => (
                <li
                  key={index}
                  className="flex items-baseline gap-5 py-5 transition-colors hover:text-white"
                >
                  <span className="font-mono text-xs font-semibold text-emerald-400 shrink-0">
                    0{index + 1}
                  </span>
                  <p className="text-base sm:text-lg text-neutral-200 leading-relaxed">
                    {item}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
