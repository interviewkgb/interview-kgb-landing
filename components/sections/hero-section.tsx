import Link from "next/link";
import { PromoVideoPlaceholder } from "@/components/ui/promo-video-placeholder";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="relative px-4 pt-12 pb-20 lg:pt-24 lg:pb-32 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
          {/* Copy column. */}
          <div className="lg:col-span-1">
            <p className="mb-4 font-mono text-xs font-semibold tracking-widest text-accent-emerald uppercase">
              Interview Intelligence for Software Engineers
            </p>
            <h1 className="mb-6 text-4xl lg:text-5xl font-bold tracking-tight text-text-primary leading-[1.15]">
              Stop walking into{" "}
              <span className="text-accent-emerald">interviews blind.</span>
            </h1>
            <p className="mb-8 max-w-lg text-lg text-text-secondary leading-relaxed">
              You know how to build software. But do you know what your next
              employer is actually going to test?
            </p>
            <p className="mb-8 max-w-lg text-lg text-text-secondary leading-relaxed">
              Interview KGB investigates companies, engineering teams, job
              requirements and documented interview experiences to help you
              prepare with intelligence instead of guesswork.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="#early-access"
                className="flex w-full sm:w-auto items-center justify-center gap-2 bg-accent-emerald text-accent-emerald-dark font-semibold rounded px-6 py-3 text-sm hover:bg-accent-emerald/90 transition-colors focus-visible:outline-2 focus-visible:outline-accent-emerald"
              >
                Get Founder&apos;s Early Access
              </Link>
            </div>
            <p className="mt-4 max-w-lg text-sm text-text-muted">
              Join the pre-launch list for the Kickstarter launch notification
              and exclusive Founder&apos;s Early-Bird offer.
            </p>
          </div>

          {/* Promotional video placeholder column. */}
          <div className="mt-12 lg:mt-0 lg:col-span-1">
            <PromoVideoPlaceholder />
          </div>
        </div>
      </div>
    </section>
  );
}
