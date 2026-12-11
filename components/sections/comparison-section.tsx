import { cn } from "@/lib/utils";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

const COMPARISON_ROWS = [
  {
    generic: "General interview suggestions",
    kgb: "Company-specific research",
  },
  {
    generic: "Common technical questions",
    kgb: "Documented candidate experiences",
  },
  {
    generic: "Broad preparation advice",
    kgb: "Role-specific investigation",
  },
  {
    generic: "Scattered conversational output",
    kgb: "Structured intelligence dossier",
  },
  {
    generic: "Manual research and organization",
    kgb: "Research organized around your upcoming interview",
  },
];

export function ComparisonSection() {
  return (
    <Reveal id="the-difference" className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="04 // THE DIFFERENCE"
          heading="ChatGPT generates suggestions. Interview KGB investigates the evidence."
          description={
            <>
              General-purpose AI can help you generate questions and practice
              answers. But preparing for a specific company requires more than
              asking for a generic Senior Software Engineer interview
              checklist.
            </>
          }
        />

        <div className="mt-16 overflow-x-auto rounded-xl border border-border bg-black/40">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr>
                <th
                  className="h-12 px-4 sm:px-6 font-mono text-xs font-semibold uppercase tracking-tighter text-text-muted border-b border-border/60 bg-black/20"
                >
                  Generic AI chatbot
                </th>
                <th
                  className="h-12 px-4 sm:px-6 font-mono text-xs font-semibold uppercase tracking-tighter text-accent-emerald border-b border-accent-emerald/40 bg-accent-emerald/5"
                >
                  Interview KGB
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, index) => (
                <tr
                  key={index}
                  className={cn(
                    "border-b border-border/40 transition-colors hover:bg-white/5",
                    index % 2 === 1 && "bg-black/20"
                  )}
                >
                  <td className="p-4 sm:p-6 text-text-secondary">
                    {row.generic}
                  </td>
                  <td className="p-4 sm:p-6 text-text-primary font-medium">
                    {row.kgb}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-12 text-center lg:text-left">
          <p className="text-lg text-text-secondary leading-relaxed">
            The objective isn&apos;t to replace AI. It&apos;s to make interview
            preparation more informed, structured and specific.
          </p>
        </div>
      </div>
    </Reveal>
  );
}
