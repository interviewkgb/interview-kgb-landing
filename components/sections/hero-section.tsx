import Link from "next/link";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";
import { PromoVideoPlaceholder } from "@/components/ui/promo-video-placeholder";
import { EarlyAccessForm } from "@/components/forms/early-access-form";


export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-900 pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl">
          <h1 className="heading-hero mt-6 font-bold text-white">
            You don&apos;t need to learn 500 interview questions.{" "}
            <span className="text-emerald-400">You need the right 25.</span>
          </h1>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-base sm:text-lg text-neutral-200 leading-relaxed max-w-2xl">
              Stop guessing what your next interview will cover. Discover the questions most likely to come up based on company-specific research and real candidate experiences.
            </p>

          </div>

          <div className="flex flex-col gap-2.5 lg:col-span-5 lg:items-end">
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full lg:w-auto lg:justify-end">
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
            <p className="font-mono text-[11px] text-neutral-400 lg:text-right">
              Free during beta. Limited to 50 early testers.
            </p>
          </div>
        </div>

        {/* Full-width 16:9 centerpiece promotional video frame */}
        <div className="mt-12 lg:mt-14">
          <PromoVideoPlaceholder />
        </div>

        {/* Inline email capture directly below the video */}
        <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-emerald-500/25 bg-neutral-950/90 p-5 sm:p-6 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
              Become one of the first 50 beta testers
            </p>
            <span className="font-mono text-[11px] text-neutral-400">
              Free Beta Access
            </span>
          </div>
          <EarlyAccessForm
            variant="inline"
            submitLabel="Get Free Beta Access"
            reassurance="Free during beta. Limited to 50 early testers."
          />
        </div>
      </div>
    </section>
  );
}
