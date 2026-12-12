import Link from "next/link";
import { ZephyrInvestigationDemo } from "@/components/dossier/zephyr-investigation-demo";
import { SectionIndex } from "@/components/brand/section-index";
import { EvidenceBadge } from "@/components/visual/evidence-badge";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";

const DOSSIER_DELIVERABLES = [
  "Candidate-reported interview experiences",
  "Hiring team intelligence",
  "Engineering footprint",
  "Ranked interview questions",
  "Supporting evidence and sources",
];

export function DossierSection() {
  return (
    <Reveal
      id="the-dossier"
      className="relative overflow-x-clip border-b border-neutral-900 bg-[#030304] py-24 lg:py-32"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <SectionIndex
            index="01"
            label="The Intelligence Dossier"
            tone="emerald"
            meta="Sample Briefing"
          />
          <h2 className="heading-section mt-5 font-bold text-white">
            Your interview research.{" "}
            <span className="text-emerald-400">
              Organized into one briefing.
            </span>
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed">
            Inspect a sample Interview KGB report—built from five core
            intelligence layers so you can see exactly what you receive:
          </p>
        </div>

        {/* Interactive Zephyr Cloud Demo immediately below headline & intro */}
        <div
          id="sample-dossier"
          className="mx-auto mt-10 max-w-5xl scroll-mt-24 px-4 sm:px-8 lg:px-10"
        >
          <div className="relative py-4 sm:py-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_50%_50%,rgba(14,165,233,0.18),rgba(6,182,212,0.07)_48%,transparent_76%)] blur-2xl"
            />
            <ZephyrInvestigationDemo />
          </div>
        </div>

        {/* Five core intelligence layers & Evidence Grounding Classification */}
        <div className="mx-auto mt-10 max-w-5xl grid gap-6 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <ul className="flex flex-wrap gap-2">
              {DOSSIER_DELIVERABLES.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 rounded-full border border-neutral-800 bg-neutral-950/90 px-3 py-1 font-mono text-[11px] text-neutral-200"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-neutral-800/90 bg-neutral-950/90 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Evidence Grounding Classification
              </p>
              <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                Every finding makes clear what is documented, what is inferred
                and which sources support it:
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <EvidenceBadge grounding="direct_evidence" />
                <EvidenceBadge grounding="inferred" />
                <EvidenceBadge grounding="general_knowledge" />
              </div>
            </div>
          </div>
        </div>

        {/* Static inline conversion banner below the dossier & grounding block */}
        <div className="mx-auto mt-8 flex max-w-5xl flex-wrap items-center justify-between gap-4 rounded-xl border border-emerald-500/20 bg-neutral-950/80 px-6 py-4">
          <p className="text-sm text-neutral-300">
            Want a briefing like this for your next target company?{" "}
            <span className="font-mono text-xs text-emerald-400">
              Free during beta · Limited to 50 early testers.
            </span>
          </p>
          <Link
            href="#early-access"
            className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-black shadow-sm transition-colors hover:bg-neutral-200"
          >
            <span>Get Free Beta Access</span>
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </Reveal>
  );
}
