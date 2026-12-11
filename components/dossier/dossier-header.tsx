import {
  DOSSIER_BATCH_SOURCES,
  DOSSIER_SAMPLE_META,
} from "@/data/dossier";
import { StatusIndicator } from "@/components/brand/status-indicator";

/**
 * Application workspace header & 6-source BatchCards strip faithfully adapted
 * from rp-interviews-investigator/frontend/app/page.tsx and BatchCards.tsx.
 */
export function DossierHeader() {
  return (
    <div className="border-b border-neutral-800/90 bg-neutral-950/90">
      {/* Top Application Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800/80 px-4 py-3.5 sm:px-7">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.8)]"
          />
          <span className="text-sm font-semibold tracking-tight text-white">
            InterviewKGB
          </span>
          <span className="text-neutral-700">/</span>
          <span className="font-mono text-xs text-neutral-400">
            run {DOSSIER_SAMPLE_META.runId} · depth:{" "}
            {DOSSIER_SAMPLE_META.depth.toLowerCase()}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* EvidenceCount pill from components/evidence/EvidenceCount.tsx */}
          <span className="inline-flex items-center rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-300 ring-1 ring-inset ring-emerald-500/30">
            {DOSSIER_SAMPLE_META.collectedCount} collected
          </span>
          {/* ReportFreshnessBadge from components/datasets/ReportFreshnessBadge.tsx */}
          <StatusIndicator status="fresh" />
          {/* Explicit non-deceptive sample label */}
          <span className="inline-flex items-center rounded-md border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300">
            Sample · Illustrative
          </span>
        </div>
      </div>

      {/* Active Opportunity Workspace Bar (matches frontend/app/page.tsx line 1813) */}
      <div className="px-4 py-5 sm:px-7">
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-neutral-800/80 bg-black/70 px-4 py-3 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
              Workspace:
            </span>
            <span className="font-semibold text-white">
              {DOSSIER_SAMPLE_META.company}
            </span>
            <span className="text-neutral-600">·</span>
            <span className="text-neutral-300">{DOSSIER_SAMPLE_META.role}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-400">
              JD: ✓ Attached
            </span>
            <span className="rounded-full border border-neutral-800 bg-neutral-900 px-2.5 py-0.5 font-mono text-[11px] text-neutral-300">
              Version {DOSSIER_SAMPLE_META.version}
            </span>
          </div>
        </div>

        {/* 6-Source Collection Strip (matches BatchCards.tsx) */}
        <ul
          aria-label="Investigation collection sources"
          className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6"
        >
          {DOSSIER_BATCH_SOURCES.map((source) => (
            <li
              key={source.sourceType}
              className="rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-3 transition-colors hover:border-neutral-700/80"
            >
              <p className="text-xs font-medium text-neutral-200 truncate">
                {source.label}
              </p>
              <div className="mt-2">
                <StatusIndicator status={source.status} />
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-neutral-500 truncate">
                {source.recordsLabel}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
