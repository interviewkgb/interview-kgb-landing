import { EarlyAccessForm } from "@/components/forms/early-access-form";
import { SectionIndex } from "@/components/brand/section-index";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";

const BENEFITS = [
  "First-day Kickstarter launch alert before early-bird tiers close.",
  "Access to the Founder's Early-Bird offer.",
  "Priority invitations to pre-launch beta testing.",
  "Concise product milestones—no spam.",
];

export function EarlyAccessSection() {
  return (
    <Reveal
      id="early-access"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#040504] py-24 lg:py-32"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-emerald-500/25 bg-[#080909] p-6 sm:p-10 lg:p-14 shadow-[0_32px_100px_rgba(0,0,0,0.85)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/70 to-transparent"
          />

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionIndex
                index="07"
                label="Founder's Early Access"
                tone="emerald"
                meta="Kickstarter Pre-Launch"
              />

              <h2 className="heading-section mt-5 font-bold text-white">
                Stop preparing blind.{" "}
                <span className="text-emerald-400">
                  Get Founder&apos;s Early Access.
                </span>
              </h2>

              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                We&apos;re preparing Interview KGB for Kickstarter. Join the
                free Founder&apos;s Early-Access List to be notified the moment
                the campaign opens—and get first access to early-bird rewards
                and beta testing.
              </p>

              <ul className="mt-6 space-y-3">
                {BENEFITS.map((benefit, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm sm:text-base text-neutral-200"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 font-mono text-[11px] text-emerald-400"
                    >
                      ✓
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-neutral-800 bg-neutral-950/95 p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between border-b border-neutral-800/80 pb-3.5">
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Founder&apos;s Early-Access List
                  </span>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                    Pre-Launch
                  </span>
                </div>

                <EarlyAccessForm />

                <p className="mt-4 text-xs text-neutral-500 leading-relaxed">
                  Free to join—no payment required. Joining the list does not
                  automatically reserve a Kickstarter reward.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
