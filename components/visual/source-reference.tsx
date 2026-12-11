"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { DossierSource } from "@/data/dossier";

export interface SourceReferenceProps {
  sources: DossierSource[];
  label?: string;
  expandable?: boolean;
  className?: string;
}

/**
 * Source attribution pills & expandable quote drawer faithfully modeled after
 * rp-interviews-investigator/frontend/components/results/SourcePills.tsx and
 * CandidateStrategyBrief.tsx (CitationChip).
 */
export function SourceReference({
  sources,
  label,
  expandable = false,
  className,
}: SourceReferenceProps) {
  const [open, setOpen] = useState(false);

  if (sources.length === 0) return null;

  const hasExcerpts = expandable && sources.some((s) => Boolean(s.excerpt));

  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-wrap items-center gap-1.5">
        {label && (
          <span className="text-[11px] font-medium text-neutral-400 mr-0.5">
            {label}
          </span>
        )}
        {sources.map((source, idx) => {
          const isJd = source.kind === "job_description";
          return (
            <span
              key={`${source.domain}-${idx}`}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-mono transition-colors",
                isJd
                  ? "bg-emerald-500/10 text-emerald-300 ring-1 ring-inset ring-emerald-500/30"
                  : "border border-neutral-800 bg-neutral-900/80 text-neutral-300"
              )}
            >
              {source.citeIndex !== undefined && (
                <span className="text-[10px] font-semibold text-emerald-400">
                  [{source.citeIndex}]
                </span>
              )}
              <span>{isJd ? source.label : source.domain}</span>
              {!isJd && (
                <span className="text-[10px] text-neutral-500">
                  · {source.label}
                </span>
              )}
            </span>
          );
        })}

        {hasExcerpts && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="ml-1 inline-flex items-center gap-1 text-[11px] font-medium text-neutral-400 hover:text-neutral-200 transition-colors"
          >
            {open
              ? "Hide quotes ▲"
              : `View quotes (${sources.filter((s) => s.excerpt).length}) ▼`}
          </button>
        )}
      </div>

      {open && hasExcerpts && (
        <div className="mt-2.5 w-full space-y-2 rounded-xl border border-neutral-800/70 bg-neutral-950/90 p-3 text-xs">
          {sources
            .filter((s) => s.excerpt)
            .map((source, idx) => (
              <div
                key={`${source.domain}-excerpt-${idx}`}
                className="border-l-2 border-emerald-500/40 pl-2.5 py-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-neutral-200">
                    {source.citeIndex !== undefined
                      ? `[${source.citeIndex}] `
                      : ""}
                    {source.label}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-500">
                    {source.domain} · {source.kind}
                  </span>
                </div>
                <p className="mt-1 text-[11px] sm:text-xs italic text-neutral-300 leading-relaxed">
                  &ldquo;{source.excerpt}&rdquo;
                </p>
              </div>
            ))}
        </div>
      )}
    </div>
  );
}
