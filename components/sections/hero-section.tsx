import Link from "next/link";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";
import { PromoVideoPlaceholder } from "@/components/ui/promo-video-placeholder";

const PROOF_POINTS = [
  "Candidate-reported interview experiences",
  "Company & engineering team intelligence",
  "Evidence-backed question & topic rankings",
];

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-900 pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <IntelligenceLabel tone="emerald">
            AI-Powered Interview Intelligence · Kickstarter Pre-Launch
          </IntelligenceLabel>

          <h1 className="heading-hero mt-6 font-bold text-white">
            Know the questions{" "}
            <span className="text-emerald-400">before you walk into</span>{" "}
            the interview.
          </h1>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl">
              Interview KGB uses specialized AI agents and machine-learning
              analysis to investigate your target company, its engineering
              environment, role requirements, and candidate-reported interview
              experiences—turning scattered signals into ranked, evidence-backed
              interview intelligence.
            </p>

            <ul className="pt-1 flex flex-wrap gap-x-6 gap-y-2 text-xs sm:text-sm text-neutral-300">
              {PROOF_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400 shrink-0"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5 lg:items-end">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto lg:justify-end">
              <Link
                href="#early-access"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-sm transition-all hover:bg-neutral-200"
              >
                <span>Get Founder&apos;s Early Access</span>
                <span aria-hidden="true">→</span>
              </Link>
              <Link
                href="#the-dossier"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-5 py-3.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
              >
                See a Sample Dossier
              </Link>
            </div>
            <p className="font-mono text-[11px] text-neutral-400 lg:text-right">
              Free Kickstarter pre-launch list · Early-bird access &amp; beta
              invites · No payment required.
            </p>
          </div>
        </div>

        {/* Full-width 16:9 centerpiece promotional video frame */}
        <div className="mt-12 lg:mt-16">
          <PromoVideoPlaceholder />
        </div>
      </div>
    </section>
  );
}
