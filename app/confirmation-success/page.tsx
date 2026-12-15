import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { AgentWatermark } from "@/components/brand/agent-mark";
import { DossierCornerReticles } from "@/components/visual/dossier-frame";
import { GridBackground } from "@/components/visual/grid-background";

export const metadata: Metadata = {
  title: "Email Confirmed",
  description:
    "Your email address has been confirmed for the Interview KGB Founding Beta Wishlist.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ConfirmationSuccessPage() {
  return (
    <>
      <SiteHeader />
      <main className="relative flex flex-1 w-full items-center justify-center overflow-hidden bg-[#040504] py-28 sm:py-36">
        <GridBackground tone="brass" size={64} withSpotlight />

        <div className="relative mx-auto w-full max-w-2xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-2xl border border-accent-crimson/25 bg-[#080909] p-8 sm:p-12 shadow-[0_32px_100px_rgba(0,0,0,0.85)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-brass/70 to-transparent"
            />
            <DossierCornerReticles />

            <AgentWatermark className="absolute -right-12 -top-12 h-[320px] w-[320px] text-accent-brass opacity-[0.03]" />

            <div className="relative">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent-brass/30 bg-accent-brass/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-brass">
                <span aria-hidden="true">✓</span>
                <span>Verification Complete</span>
              </div>

              <h1 className="heading-section mt-6 font-bold text-white">
                Your email address is{" "}
                <span className="text-accent-crimson-light">confirmed.</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                You have been added to the Interview KGB Founding Beta Wishlist.
                You can expect further updates from us as beta spots open and
                new intelligence briefings go live.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-accent-crimson/40 bg-accent-crimson px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-accent-crimson-light"
                >
                  <span>Back to Interview KGB</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
