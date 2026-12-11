import { cn } from "@/lib/utils";

export interface ResearchSourceProps {
  label: string;
  domain: string;
  kind: string;
}

export function ResearchSource({ label, domain, kind }: ResearchSourceProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-black/40 px-2 py-0.5 text-[10px] font-mono text-text-muted hover:border-border-hover transition-colors",
        label === "direct_evidence" ? "" : ""
      )}
    >
      {label}
      <span className="text-text-muted">{domain}</span>
      <span className="text-text-muted">{kind}</span>
    </span>
  );
}
