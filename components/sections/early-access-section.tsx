import { Suspense } from "react";
import { connection } from "next/server";
import { EarlyAccessCard } from "@/components/forms/early-access-card";
import { AgentWatermark } from "@/components/brand/agent-mark";
import { SectionIndex } from "@/components/brand/section-index";
import { DossierCornerReticles } from "@/components/visual/dossier-frame";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";
import { fetchBetaSpots } from "@/lib/brevo-spots";

const BENEFITS = [
  "Free beta access during the founding testing period.",
  "BYOK (Bring Your Own Key) support—test with your own LLM providers and API keys.",
  "Early product access before public release.",
  "Priority onboarding for your upcoming interview loops.",
  "Direct opportunity to influence product development.",
  "Clear post-beta transition—founding testers receive advance notice and preferred terms before paid plans launch.",
];

async function LiveEarlyAccessCard() {
  // Opt into per-request dynamic rendering under Next.js 16 Cache Components
  // so remaining beta spots are fetched live from Brevo on every page load
  // and full browser refresh—never baked into a stale static build snapshot.
  await connection();
  const result = await fetchBetaSpots({ env: process.env });

  return <EarlyAccessCard initialSpots={result.ok ? result.data : null} />;
}

export function EarlyAccessSection() {
  return (
    <Reveal className="relative overflow-hidden border-b border-neutral-900 bg-[#040504] py-24 lg:py-32">
      <GridBackground tone="brass" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          id="early-access"
          className="relative overflow-hidden rounded-2xl border border-accent-crimson/25 bg-[#080909] p-6 sm:p-10 lg:p-14 shadow-[0_32px_100px_rgba(0,0,0,0.85)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-brass/70 to-transparent"
          />
          <DossierCornerReticles />

          {/* Ultra-faint classified dossier silhouette — zero layout impact */}
          <AgentWatermark className="absolute -right-8 -top-12 h-[440px] w-[440px] text-accent-brass opacity-[0.03]" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <SectionIndex
                index="07"
                label="Founding Beta"
                tone="brass"
                meta="Limited to 50 Early Testers"
              />

              <h2 className="heading-section mt-5 font-bold text-white">
                Become one of the first 50{" "}
                <span className="text-accent-crimson-light">
                  Interview KGB beta testers.
                </span>
              </h2>

              <p className="mt-4 text-base sm:text-lg text-neutral-300 leading-relaxed">
                Join the founding beta to get full access to company-specific
                interview reports while we refine the product with experienced
                engineers.
              </p>

              <ul className="mt-6 space-y-3">
                {BENEFITS.map((benefit, index) => {
                  const isByok = benefit.startsWith("BYOK");
                  return (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm sm:text-base text-neutral-200"
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border font-mono text-[11px] ${
                          isByok
                            ? "border-accent-crimson/45 bg-accent-crimson/10 text-accent-crimson-light"
                            : "border-accent-brass/30 bg-accent-brass/10 text-accent-brass"
                        }`}
                      >
                        ✓
                      </span>
                      <span className={isByok ? "text-accent-crimson-light" : undefined}>
                        {benefit}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <Suspense fallback={<EarlyAccessCard initialSpots={null} isLoading />}>
                <LiveEarlyAccessCard />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </Reveal>
  );
}
