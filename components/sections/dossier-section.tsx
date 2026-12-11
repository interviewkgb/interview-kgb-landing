import { DossierPreview } from "@/components/dossier/dossier-preview";
import { SectionIndex } from "@/components/brand/section-index";
import { EvidenceBadge } from "@/components/visual/evidence-badge";
import { GridBackground } from "@/components/visual/grid-background";
import { Reveal } from "@/components/ui/reveal";

export function DossierSection() {
  return (
    <Reveal
      id="the-dossier"
      className="relative overflow-hidden border-b border-neutral-900 bg-[#030304] py-24 lg:py-32"
    >
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric header + Evidence Classification Legend */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionIndex
              index="03"
              label="The Intelligence Dossier"
              tone="emerald"
              meta="State B · Intelligence"
            />
            <h2 className="heading-section mt-5 font-bold text-white">
              Meet your interview{" "}
              <span className="text-emerald-400">intelligence briefing.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-base sm:text-lg text-neutral-300 leading-relaxed">
              Interview KGB turns scattered company and recruitment research
              into a structured intelligence dossier for your upcoming
              interview. Instead of starting from generic interview questions,
              investigate the specific company, position and engineering
              context.
            </p>
          </div>

          {/* Grounding classification legend directly matching rp-interviews-investigator */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-neutral-800/90 bg-neutral-950/90 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-neutral-400">
                Evidence Grounding Classification
              </p>
              <p className="mt-1.5 text-xs text-neutral-400 leading-relaxed">
                Every finding carries an explicit grounding badge so documented
                facts, research inferences and general guidance are never
                conflated:
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <EvidenceBadge grounding="direct_evidence" />
                <EvidenceBadge grounding="inferred" />
                <EvidenceBadge grounding="general_knowledge" />
              </div>
            </div>
          </div>
        </div>

        {/* Flagship interactive product workspace demonstration */}
        <div className="mt-12 lg:mt-14">
          <DossierPreview />
        </div>
      </div>
    </Reveal>
  );
}
