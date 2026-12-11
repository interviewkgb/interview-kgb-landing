import type { ManualSourceGroup } from "@/data/manual-research";

export interface ResearchSourceGroupProps {
  group: ManualSourceGroup;
  indexNumber: string;
}

export function ResearchSourceGroup({
  group,
  indexNumber,
}: ResearchSourceGroupProps) {
  return (
    <div className="rounded-xl border border-neutral-800/80 bg-neutral-950/80 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 border-b border-neutral-800/70 pb-2.5">
        <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-neutral-200">
          {group.title}
        </h4>
        <span className="font-mono text-[10px] text-rose-400/90">
          {indexNumber}
        </span>
      </div>

      <ul className="mt-3 space-y-2">
        {group.items.map((item, idx) => (
          <li
            key={idx}
            className="flex items-start gap-2 text-xs sm:text-sm text-neutral-300 leading-relaxed"
          >
            <span
              aria-hidden="true"
              className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-rose-400/80"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
