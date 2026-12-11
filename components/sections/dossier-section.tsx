import { DossierPreview } from "@/components/dossier/dossier-preview";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function DossierSection() {
  return (
    <Reveal id="the-dossier" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="02 // THE INTELLIGENCE DOSSIER"
          heading="Meet your interview intelligence briefing."
          description={
            <>
              Interview KGB turns scattered company and recruitment research
              into a structured intelligence dossier for your upcoming
              interview. Instead of starting from generic interview questions,
              investigate the specific company, position and engineering
              context.
            </>
          }
        />

        <div className="mt-16">
          <p className="mb-6 text-xs font-mono font-semibold uppercase tracking-tighter text-text-muted">
            Live dossier preview — sample data, labeled illustrative
          </p>
          <DossierPreview />
        </div>

        <div className="mt-16 grid lg:grid-cols-2 gap-8">
          <div>
            <p className="mb-4 text-lg text-text-secondary leading-relaxed">
              Five clearly separated modules. Every finding carries a grounding
              label — direct evidence, inferred, or general knowledge — so you
              always know what is reported versus what is estimated.
            </p>
            <ul className="space-y-3 text-sm text-text-secondary">
              <li className="flex gap-3">
                <span className="shrink-0 w-5 flex h-5 items-center justify-center rounded bg-accent-emerald text-accent-emerald-dark text-xs font-bold">
                  01
                </span>
                Company &amp; Engineering Intelligence
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-5 flex h-5 items-center justify-center rounded bg-accent-emerald text-accent-emerald-dark text-xs font-bold">
                  02
                </span>
                Interview Experience Research
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-5 flex h-5 items-center justify-center rounded bg-accent-emerald text-accent-emerald-dark text-xs font-bold">
                  03
                </span>
                Role-Specific Expectations
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-5 flex h-5 items-center justify-center rounded bg-accent-emerald text-accent-emerald-dark text-xs font-bold">
                  04
                </span>
                Technical Preparation Brief
              </li>
              <li className="flex gap-3">
                <span className="shrink-0 w-5 flex h-5 items-center justify-center rounded bg-accent-emerald text-accent-emerald-dark text-xs font-bold">
                  05
                </span>
                Questions Worth Asking
              </li>
            </ul>
          </div>
          <div className="hidden lg:block">
            {/* Visual balance column — the dossier preview is the visual focus. */}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
