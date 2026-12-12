import Link from "next/link";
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
            <h1 className="text-[clamp(2.35rem,4.4vw,3.9rem)] font-bold leading-[1.05] tracking-[-0.035em] text-white">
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
                  href="#sample-dossier"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/60 px-5 py-3.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
                >
                  Inspect Sample Dossier
                </Link>
              </div>
            </div>
          </div>

          {/* Right column (~42%): Cinematic product walkthrough video preview */}
          <div className="lg:col-span-5">
            <PromoVideoPlaceholder src="/FIRST%20EXPORT.mp4" />
            <div className="relative z-10 mx-auto -mt-3.5 w-fit max-w-full rounded-lg border border-neutral-200 bg-white px-4 py-2.5 text-center shadow-[0_14px_36px_rgba(0,0,0,0.7)]">
              <span
                aria-hidden="true"
                className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-l border-t border-neutral-200 bg-white"
              />
              <p className="relative font-mono text-xs font-semibold text-black">
                Free during beta. Limited to 50 early testers.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
