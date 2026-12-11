import {
  MANUAL_CHAOS_SNIPPETS,
  MANUAL_SOURCE_GROUPS,
} from "@/data/manual-research";
import { SectionIndex } from "@/components/brand/section-index";
import { StatusIndicator } from "@/components/brand/status-indicator";
import { ResearchSourceGroup } from "./research-source-group";

/**
 * STAGE 01 — MANUAL RESEARCH
 *
 * Combines the three manual research categories (Company Intelligence, People
 * Intelligence, Interview History) with a controlled crimson-accented
 * overlapping browser-tab composition inspired by sharedChaos.tsx and
 * 2-interview-kgb.tsx.
 */
export function ManualResearchPanel() {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-rose-500/25 bg-[#070709] p-5 sm:p-8 lg:p-10 shadow-[0_24px_80px_rgba(0,0,0,0.75)]">
      {/* Localized crimson ambient illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_55%_at_80%_25%,rgba(244,63,94,0.10)_0%,transparent_70%)]"
      />

      <div className="relative grid gap-10 lg:grid-cols-12 items-start">
        {/* Left: Copy & 3 Manual Source Groups */}
        <div className="lg:col-span-7">
          <SectionIndex
            index="01"
            label="The Manual Route"
            tone="crimson"
            meta="Time-Consuming · Unconnected"
          />

          <h3 className="heading-subsection mt-4 font-bold text-white">
            Dozens of sources. Hours of research.{" "}
            <span className="text-rose-400">
              Information scattered everywhere.
            </span>
          </h3>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {MANUAL_SOURCE_GROUPS.map((group, idx) => (
              <ResearchSourceGroup
                key={group.id}
                group={group}
                indexNumber={`0${idx + 1}`}
              />
            ))}
          </div>

          <div className="mt-6 rounded-xl border-l-2 border-l-rose-500 border border-neutral-800/80 bg-neutral-950/90 px-4 py-3.5">
            <p className="text-sm sm:text-base font-semibold text-white">
              The information exists. Finding it, organizing it and connecting it
              takes time.
            </p>
          </div>
        </div>

        {/* Right: Layered Browser Tabs & Fragmented Snippets */}
        <div className="lg:col-span-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/25 bg-neutral-950/90 px-3 py-2 font-mono text-[11px]">
            <span className="flex items-center gap-2 text-rose-400 font-semibold uppercase tracking-wider">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-rose-500"
              />
              Manual Research Overload
            </span>
            <span className="text-[10px] uppercase tracking-wider text-neutral-500">
              Illustrative tabs
            </span>
          </div>

          <div className="space-y-3">
            {MANUAL_CHAOS_SNIPPETS.map((item, idx) => (
              <div
                key={item.id}
                className={`overflow-hidden rounded-xl border border-rose-500/25 bg-[#0b0b0e]/95 shadow-[0_14px_34px_rgba(0,0,0,0.75)] ${
                  idx % 2 === 1 ? "lg:ml-5" : "lg:mr-4"
                }`}
              >
                <div className="flex items-center justify-between gap-2 border-b border-neutral-800/80 bg-[#070709] px-3 py-1.5">
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] font-mono text-[8px] font-bold ${item.sourceColor}`}
                    >
                      {item.sourceBadge}
                    </span>
                    <span className="truncate font-mono text-[11px] font-medium text-neutral-200">
                      {item.tabTitle}
                    </span>
                  </div>
                  <StatusIndicator status="conflict" label={item.tag} />
                </div>
                <div className="px-3.5 py-2.5">
                  <p className="truncate font-mono text-[10px] text-neutral-500">
                    {item.url}
                  </p>
                  <p className="mt-1 text-xs text-neutral-300 leading-relaxed">
                    {item.snippet}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
