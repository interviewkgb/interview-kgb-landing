import { cn } from "@/lib/utils";
import { StatusIndicator } from "@/components/brand/status-indicator";

interface ChaosWindowItem {
  id: string;
  activeTab: string;
  bgTab: string;
  tabOverflow: string;
  url: string;
  tag: string;
  status: "conflict" | "outdated";
  sourceCode: string;
  sourceBg: string;
  title: string;
  meta: string;
  lines: Array<{ prefix?: string; text: string; highlight?: boolean }>;
  offsetClass: string;
}

const CHAOS_WINDOWS: ChaosWindowItem[] = [
  {
    id: "reddit-conflict",
    activeTab: "r/cscareerquestions · Loop...",
    bgTab: "LeetCode #297",
    tabOverflow: "+41 tabs",
    url: "reddit.com/r/cscareerquestions/comments/anyone_interviewed_recently",
    tag: "CONFLICTING ADVICE",
    status: "conflict",
    sourceCode: "r/",
    sourceBg: "bg-[#ff4500] text-white",
    title: "Anyone interviewed for Senior Backend recently? Contradictory info everywhere",
    meta: "Posted 2 yr. ago · 34 comments · unverified thread",
    lines: [
      {
        prefix: "▲ 42",
        text: "“100% dynamic programming & graph puzzles. Don’t bother studying architecture.”",
        highlight: true,
      },
      {
        prefix: "▲ 39",
        text: "“Complete opposite for me — zero LeetCode, pure distributed systems & SQL locks.”",
        highlight: true,
      },
    ],
    offsetClass: "lg:-mr-6",
  },
  {
    id: "glassdoor-stale",
    activeTab: "Interview Reviews (Page 9)...",
    bgTab: "Blind Thread",
    tabOverflow: "+29 tabs",
    url: "glassdoor.com/Interview/Senior-Engineer-Reviews-Archive-2021",
    tag: "OUTDATED · 2021",
    status: "outdated",
    sourceCode: "G",
    sourceBg: "bg-[#0caa41] text-white",
    title: "Anonymous Candidate — Senior Software Engineer",
    meta: "Reviewed Oct 2021 · Pre-reorg hiring loop · No team context",
    lines: [
      {
        text: "“Prepared generic flashcards all weekend. First 10 minutes went straight into their internal event architecture—had no idea what team even owned it.”",
      },
    ],
    offsetClass: "lg:ml-8 lg:-mt-3",
  },
  {
    id: "generic-ai",
    activeTab: "Generic AI — Top 50 Prep...",
    bgTab: "prep_notes_3am.md",
    tabOverflow: "+36 tabs",
    url: "chat.example/c/generic-senior-software-engineer-checklist",
    tag: "ZERO COMPANY CONTEXT",
    status: "conflict",
    sourceCode: "AI",
    sourceBg: "bg-neutral-200 text-black",
    title: "Prompt: “Give me Senior Software Engineer interview questions”",
    meta: "Generic boilerplate · Same list every candidate memorizes",
    lines: [
      { text: "1. Tell me about a time you disagreed with a coworker." },
      { text: "2. Design a generic URL shortener like Bit.ly." },
      { text: "3. Where do you see yourself in five years?" },
    ],
    offsetClass: "lg:mr-4 lg:-mt-3",
  },
];

const SCATTERED_TABS = [
  "top-50-behavioral-questions.io",
  "leetcode.com/problems/median-of-two-sorted-arrays",
  "untitled_prep_panic_3am.md",
  "blind.com/post/loop-changed-last-month",
];

/**
 * STATE A — CHAOS visual composition inspired by sharedChaos.tsx and
 * 2-interview-kgb.tsx (RealisticBrowserWindow).
 *
 * Uses restrained crimson storytelling accents (#F43F5E) on dark browser
 * chrome. Explicitly labeled illustrative so snippets are never mistaken for
 * real candidate reports.
 */
export function ChaosPanel({ className }: { className?: string }) {
  return (
    <div className={cn("relative", className)}>
      {/* Subtle localized crimson ambient glow behind stacked windows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-3xl bg-[radial-gradient(ellipse_at_55%_45%,rgba(244,63,94,0.14)_0%,transparent_70%)]"
      />

      {/* Browser overload status header */}
      <div className="relative mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-rose-500/25 bg-neutral-950/90 px-3.5 py-2 font-mono text-[11px]">
        <div className="flex items-center gap-2 text-rose-400">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.8)]"
          />
          <span className="font-semibold tracking-wider uppercase">
            Unstructured Prep · 42 Open Tabs
          </span>
        </div>
        <span className="text-[10px] uppercase tracking-wider text-neutral-500">
          Illustrative scenario
        </span>
      </div>

      {/* Scattered background tab pills */}
      <div
        aria-hidden="true"
        className="relative mb-3 flex flex-wrap gap-1.5 opacity-70"
      >
        {SCATTERED_TABS.map((tab) => (
          <span
            key={tab}
            className="inline-flex items-center gap-1.5 rounded border border-neutral-800/90 bg-neutral-950 px-2.5 py-1 font-mono text-[10px] text-neutral-500"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-rose-500/60" />
            <span className="truncate max-w-[200px]">{tab}</span>
            <span className="text-neutral-600">×</span>
          </span>
        ))}
      </div>

      {/* Layered realistic browser windows */}
      <div className="relative space-y-3.5">
        {CHAOS_WINDOWS.map((win) => (
          <div
            key={win.id}
            className={cn(
              "relative overflow-hidden rounded-xl border border-rose-500/30 bg-[#0b0b0e]/95 shadow-[0_20px_50px_rgba(0,0,0,0.85),0_0_24px_rgba(244,63,94,0.08)] transition-colors hover:border-rose-500/45",
              win.offsetClass
            )}
          >
            {/* Chrome top tab bar */}
            <div className="flex items-center gap-1.5 border-b border-neutral-800/90 bg-[#070709] px-3 pt-2">
              {/* Window dots */}
              <div
                aria-hidden="true"
                className="flex items-center gap-1.5 pr-2 pb-2 shrink-0"
              >
                <span className="h-2 w-2 rounded-full bg-rose-500/90" />
                <span className="h-2 w-2 rounded-full bg-amber-500/70" />
                <span className="h-2 w-2 rounded-full bg-neutral-700" />
              </div>

              {/* Active crimson-accented tab */}
              <div className="flex min-w-0 max-w-[210px] sm:max-w-[240px] items-center gap-1.5 rounded-t-md border-t-2 border-t-rose-500 border-x border-x-neutral-800 bg-[#141419] px-2.5 py-1.5">
                <span
                  className={cn(
                    "inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] font-mono text-[8px] font-bold",
                    win.sourceBg
                  )}
                >
                  {win.sourceCode}
                </span>
                <span className="truncate text-[11px] font-medium text-neutral-200">
                  {win.activeTab}
                </span>
                <span
                  aria-hidden="true"
                  className="ml-auto text-[11px] text-neutral-500"
                >
                  ×
                </span>
              </div>

              {/* Squished inactive tab */}
              <div className="hidden sm:flex min-w-0 max-w-[130px] items-center gap-1 rounded-t-md border-x border-t border-neutral-800/60 bg-neutral-900/40 px-2.5 py-1.5 text-[10px] text-neutral-500">
                <span className="truncate">{win.bgTab}</span>
              </div>

              {/* Overload tab badge */}
              <span className="ml-auto mb-1.5 shrink-0 rounded bg-rose-500/15 border border-rose-500/30 px-2 py-0.5 font-mono text-[10px] font-semibold text-rose-400">
                {win.tabOverflow}
              </span>
            </div>

            {/* Address bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-800/70 bg-neutral-950/90 px-3.5 py-1.5">
              <span className="truncate font-mono text-[11px] text-neutral-500 max-w-[240px] sm:max-w-md">
                {win.url}
              </span>
              <StatusIndicator status={win.status} label={win.tag} />
            </div>

            {/* Window content snippet */}
            <div className="p-4">
              <p className="text-sm font-semibold text-neutral-100 leading-snug">
                {win.title}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-neutral-500">
                {win.meta}
              </p>

              <div className="mt-3 space-y-1.5">
                {win.lines.map((line, i) => (
                  <div
                    key={i}
                    className={cn(
                      "flex items-start gap-2 rounded-lg px-2.5 py-1.5 text-xs leading-relaxed",
                      line.highlight
                        ? "border border-rose-500/20 bg-rose-500/[0.06] text-neutral-200"
                        : "bg-neutral-900/50 text-neutral-400"
                    )}
                  >
                    {line.prefix && (
                      <span className="shrink-0 font-mono text-[10px] font-semibold text-rose-400 pt-0.5">
                        {line.prefix}
                      </span>
                    )}
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Explicit non-deceptive disclosure caption */}
      <p className="relative mt-3 font-mono text-[11px] text-neutral-500">
        Illustrative Composite · Depicts typical fragmented pre-interview research across public tabs.
      </p>
    </div>
  );
}
