"use client";

import { useCallback, useState, type FormEvent } from "react";
import {
  ZEPHYR_DOSSIER_DATASET,
  ZEPHYR_RESEARCH_FINDINGS,
} from "@/data/dossier";
import { DossierFrame } from "@/components/visual/dossier-frame";
import { DossierPreview } from "./dossier-preview";
import { EcgInvestigationMonitor } from "./ecg-investigation-monitor";

type DemoPhase = "idle" | "investigating" | "ready";

const INPUT_CLASSES =
  "rounded-lg border border-neutral-800 bg-black px-3.5 py-2 text-sm text-neutral-100 placeholder-neutral-500 outline-none transition-colors focus:border-neutral-500 focus:ring-1 focus:ring-neutral-500";

const LABEL_CLASSES =
  "text-xs font-medium uppercase tracking-wide text-neutral-300";

/**
 * Interactive preconfigured Zephyr Cloud investigation demo using the exact
 * form & control styling from GranularSourceControls.tsx in
 * interview-questions-investigator/frontend.
 */
export function ZephyrInvestigationDemo() {
  const [phase, setPhase] = useState<DemoPhase>("idle");
  const [reducedMotion, setReducedMotion] = useState(false);

  // Interactive form controls matching GranularSourceControls.tsx
  const [depth, setDepth] = useState("deep");

  const startDemo = useCallback(() => {
    if (phase !== "idle") return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReducedMotion(prefersReduced);
    setPhase("investigating");
  }, [phase]);

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      startDemo();
    },
    [startDemo]
  );

  const completeDemo = useCallback(() => {
    setPhase("ready");
  }, []);

  const replayDemo = useCallback(() => {
    setPhase("idle");
  }, []);

  if (phase === "ready") {
    return (
      <DossierPreview
        dataset={ZEPHYR_DOSSIER_DATASET}
        onReplay={replayDemo}
      />
    );
  }

  const { meta } = ZEPHYR_DOSSIER_DATASET;

  const isIdle = phase === "idle";

  return (
    <DossierFrame
      className={
        isIdle
          ? "border-emerald-500/40 bg-[#070c0f]/95 animate-demo-aura"
          : undefined
      }
      topHighlightClassName={isIdle ? "via-emerald-400/75" : undefined}
    >
      {/* Top Cockpit Chrome Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-neutral-800/80 bg-neutral-950/90 px-5 py-2.5 sm:px-8">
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
            {phase === "idle"
              ? "New Investigation"
              : "Running Sample Investigation"}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            Preconfigured Demo
          </span>
          <span className="inline-flex items-center rounded-md border border-neutral-800 bg-neutral-900 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400">
            Concept Preview
          </span>
        </div>
      </div>

      {phase === "idle" ? (
        <div className="p-5 sm:px-8 sm:py-6">
          <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/40 p-5 backdrop-blur-sm transition-all hover:border-neutral-700/80">
            <form onSubmit={handleSubmit} className="grid gap-4 sm:grid-cols-4">
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label htmlFor="demo-company" className={LABEL_CLASSES}>
                  Company
                </label>
                <input
                  id="demo-company"
                  name="company"
                  value={meta.company}
                  readOnly
                  aria-invalid="false"
                  placeholder="Google"
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="demo-role" className={LABEL_CLASSES}>
                  Role
                </label>
                <input
                  id="demo-role"
                  name="role"
                  value={meta.role}
                  readOnly
                  aria-invalid="false"
                  placeholder="Senior Software Engineer"
                  className={INPUT_CLASSES}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="depth" className={LABEL_CLASSES}>
                  Depth
                </label>
                <div className="relative">
                  <select
                    id="depth"
                    name="depth"
                    value={depth}
                    onChange={(e) => setDepth(e.target.value)}
                    className={`${INPUT_CLASSES} w-full appearance-none pr-9`}
                  >
                    <option value="quick">Quick</option>
                    <option value="standard">Standard</option>
                    <option value="deep">Deep</option>
                  </select>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </div>
              </div>

              <div className="sm:col-span-4 flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="rounded border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 text-xs text-neutral-300">
                  Preconfigured demo: <strong>{meta.company}</strong> •{" "}
                  {meta.role} (precomputed public signals)
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 sm:gap-3.5 ml-auto w-full sm:w-auto items-end">
                  <span className="font-mono text-[11px] text-zinc-400 order-2 sm:order-1">
                    Instant preview · No signup required
                  </span>
                  <button
                    type="submit"
                    className="btn-emerald-cta order-1 sm:order-2 inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-[#02120b] shadow-[0_6px_24px_rgba(16,185,129,0.28)] transition-colors hover:bg-emerald-300 active:scale-[0.99] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
                    >
                      <span className="btn-emerald-cta__sheen" />
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="relative h-3.5 w-3.5 text-[#02120b]"
                    >
                      <polygon points="6 4 20 12 6 20 6 4" />
                    </svg>
                    <span className="relative">Run Sample Investigation</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      ) : (
        <EcgInvestigationMonitor
          findings={ZEPHYR_RESEARCH_FINDINGS}
          reducedMotion={reducedMotion}
          onComplete={completeDemo}
          onSkip={completeDemo}
        />
      )}
    </DossierFrame>
  );
}
