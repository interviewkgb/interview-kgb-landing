"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { DossierSource } from "@/data/dossier";

export interface SourceReferenceProps {
  sources: DossierSource[];
  label?: string;
  expandable?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * Clickable source attribution pills & expandable quote drawer modeled after
 * SourcePills.tsx in interview-questions-investigator/frontend.
 */
export function SourceReference({
  sources,
  label,
  expandable = false,
  compact = false,
  className,
}: SourceReferenceProps) {
  const [open, setOpen] = useState(false);

  if (sources.length === 0) return null;

  const hasExcerpts = expandable && sources.some((s) => Boolean(s.excerpt));

  return (
    <div className={cn("w-full", className)}>
      <div className="flex flex-wrap items-center gap-1.5">
        {label && (
          <span className="mr-0.5 text-[11px] font-medium text-neutral-500">
            {label}
          </span>
        )}
        {sources.map((source, idx) => {
          const isUnverified =
            source.verificationStatus === "unverified_excluded";
          const displayLabel = compact
            ? (source.shortLabel ?? source.domain)
            : source.domain;
          const tooltipTitle = `${source.label} (${source.kind})`;
          const pillClasses = cn(
            "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-mono transition-colors whitespace-nowrap",
            isUnverified
              ? "border border-amber-500/25 bg-amber-950/20 text-amber-200 hover:border-amber-400/45"
              : "border border-neutral-800 bg-neutral-900/80 text-neutral-300 hover:border-neutral-600 hover:text-white"
          );

          const inner = (
            <>
              {source.citeIndex !== undefined && (
                <span
                  className={cn(
                    "text-[10px] font-semibold",
                    isUnverified ? "text-amber-300" : "text-accent-brass"
                  )}
                >
                  [{source.citeIndex}]
                </span>
              )}
              <span>{displayLabel}</span>
              {!compact && (
                <span className="hidden sm:inline text-[10px] text-neutral-500">
                  · {source.label}
                </span>
              )}
              {source.url && (
                <span
                  aria-hidden="true"
                  className="text-[10px] text-neutral-500"
                >
                  ↗
                </span>
              )}
            </>
          );

          return source.url ? (
            <a
              key={`${source.domain}-${idx}`}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              title={tooltipTitle}
              className={pillClasses}
            >
              {inner}
            </a>
          ) : (
            <span
              key={`${source.domain}-${idx}`}
              title={tooltipTitle}
              className={pillClasses}
            >
              {inner}
            </span>
          );
        })}

        {hasExcerpts && (
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="sm:ml-auto inline-flex shrink-0 items-center gap-1 font-mono text-[11px] font-medium text-neutral-400 hover:text-neutral-200 transition-colors cursor-pointer"
          >
            {open
              ? "Hide notes ▴"
              : `View notes (${sources.filter((s) => s.excerpt).length}) ▾`}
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
                className="border-l-2 border-accent-brass/40 pl-2.5 py-0.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  {source.url ? (
                    <a
                      href={source.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-neutral-200 hover:text-accent-brass transition-colors"
                    >
                      {source.citeIndex !== undefined
                        ? `[${source.citeIndex}] `
                        : ""}
                      {source.label} ↗
                    </a>
                  ) : (
                    <span className="font-semibold text-neutral-200">
                      {source.citeIndex !== undefined
                        ? `[${source.citeIndex}] `
                        : ""}
                      {source.label}
                    </span>
                  )}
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
