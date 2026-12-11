import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import { GridBackground } from "@/components/visual/grid-background";

export function SunTzuQuoteSection() {
  return (
    <Reveal
      id="strategic-principle"
      className="relative overflow-hidden border-b border-neutral-900 bg-black py-20 lg:py-28"
    >
      <GridBackground tone="neutral" size={64} withSpotlight />

      {/* Subtle emerald-to-neutral horizon divider accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/60 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 items-center">
          {/* Left side — Quote (visual focal point) */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-neutral-500">
              Strategic Principle · Preparation
            </p>

            <blockquote className="mt-6 border-l-2 border-emerald-500/60 pl-6 sm:pl-8">
              <p className="text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold tracking-[-0.025em] leading-[1.22] text-neutral-100">
                “If you know the enemy and know yourself, you need not fear the
                result of a hundred battles.”
              </p>
            </blockquote>

            <p className="mt-7 pl-6 sm:pl-8 font-mono text-sm font-semibold tracking-[0.14em] text-emerald-400 uppercase">
              — Sun Tzu
            </p>
          </div>

          {/* Right side — Portrait */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[300px] sm:max-w-[350px] lg:max-w-[380px]">
              {/* Soft ambient radial illumination behind portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full bg-[radial-gradient(circle_at_50%_50%,rgba(16,185,129,0.09)_0%,rgba(255,211,106,0.04)_45%,transparent_72%)]"
              />

              <div className="relative overflow-hidden rounded-2xl border border-neutral-800/80 bg-black p-4 sm:p-5 shadow-[0_28px_80px_rgba(0,0,0,0.85)]">
                {/* Architectural corner ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 left-2.5 h-2.5 w-2.5 border-t border-l border-neutral-700"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-2.5 right-2.5 h-2.5 w-2.5 border-t border-r border-neutral-700"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-neutral-700"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-neutral-700"
                />

                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-black">
                  <Image
                    src="/sun-tzu.png"
                    alt="Portrait of Sun Tzu"
                    width={506}
                    height={508}
                    className="h-full w-full object-cover object-center scale-[1.06]"
                  />
                  {/* Subtle edge vignette blending portrait into dark canvas */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_58%,rgba(0,0,0,0.65)_100%)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
