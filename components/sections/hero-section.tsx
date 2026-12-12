import Link from "next/link";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";
import { PromoVideoPlaceholder } from "@/components/ui/promo-video-placeholder";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-900 pt-12 pb-16 lg:pt-20 lg:pb-24"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column (~58%): Value proposition & primary actions */}
          <div className="lg:col-span-7">
            <IntelligenceLabel tone="emerald">
              AI-POWERED INTERVIEW INTELLIGENCE · FOUNDING BETA
            </IntelligenceLabel>

            <h1 className="mt-5 text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
              You don&apos;t need to learn 500 interview questions.{" "}
              <span className="text-emerald-400">You need the right 25.</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-200">
              Stop guessing what your next interview will cover. Discover the
              questions most likely to come up based on company-specific
              research and real candidate experiences.
            </p>

            <div className="mt-8">
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  href="#early-access"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-sm transition-all hover:bg-neutral-200"
                >
                  <span>Get Free Beta Access</span>
                  <span aria-hidden="true">→</span>
                </Link>
                <Link
                  href="#the-dossier"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-5 py-3.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
                >
                  Inspect Sample Dossier
                </Link>
              </div>
              <p className="mt-3 font-mono text-[11px] text-neutral-400">
                Free during beta. Limited to 50 early testers.
              </p>
            </div>
          </div>

          {/* Right column (~42%): Cinematic product walkthrough video preview */}
          <div className="lg:col-span-5">
            <PromoVideoPlaceholder />
          </div>
        </div>
      </div>
    </section>
  );
}
