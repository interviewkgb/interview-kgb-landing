import Link from "next/link";
import { IntelligenceLabel } from "@/components/brand/intelligence-label";
import { GridBackground } from "@/components/visual/grid-background";
import { PromoVideoPlaceholder } from "@/components/ui/promo-video-placeholder";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-900 pt-14 pb-20 lg:pt-20 lg:pb-28"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric editorial headline & promise */}
        <div className="max-w-5xl">
          <IntelligenceLabel tone="emerald">
            Interview Intelligence for Software Engineers
          </IntelligenceLabel>

          <h1 className="heading-hero mt-6 font-bold text-white">
            Stop walking into{" "}
            <span className="text-emerald-400">interviews blind.</span>
          </h1>
        </div>

        <div className="mt-8 grid gap-8 lg:mt-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-4 lg:col-span-7">
            <p className="text-lg sm:text-xl font-medium text-neutral-200 leading-relaxed max-w-2xl">
              You know how to build software. But do you know what your next
              employer is actually going to test?
            </p>
            <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-2xl">
              Interview KGB investigates companies, engineering teams, job
              requirements and documented interview experiences to help you
              prepare with intelligence instead of guesswork.
            </p>
          </div>

          <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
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
                Inspect Sample Dossier
              </Link>
            </div>
            <p className="text-xs text-neutral-500 lg:text-right max-w-md">
              Join the pre-launch list for the Kickstarter launch notification
              and exclusive Founder&apos;s Early-Bird offer.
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
