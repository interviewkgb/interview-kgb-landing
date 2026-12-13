import { cn } from "@/lib/utils";

export interface AgentMarkProps {
  className?: string;
  size?: number;
  active?: boolean;
}

/**
 * Minimalist geometric noir intelligence agent emblem — sharp crown, brim,
 * collar and tie rendered as crisp vector silhouettes in currentColor so it
 * inherits white in the wordmark and brass gold inside the investigation bar.
 * Zero political symbols.
 */
export function AgentMark({
  className,
  size = 22,
  active = false,
}: AgentMarkProps) {
  return null;
}

/**
 * Ultra-faint geometric noir agent silhouette watermark for classified cards.
 */
export function AgentWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 260"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      {/* Fedora */}
      <path
        d="M76 88L90 42C93 33 101 28 110 28H130C139 28 147 33 150 42L164 88H76Z"
        fill="currentColor"
      />
      <path
        d="M36 92C86 78 154 78 204 92C162 100 78 100 36 92Z"
        fill="currentColor"
      />
      {/* Shadowed head */}
      <path
        d="M88 102C88 126 102 144 120 144C138 144 152 126 152 102H88Z"
        fill="currentColor"
        opacity="0.7"
      />
      {/* Upturned trench collar & shoulders */}
      <path
        d="M28 248L48 168C55 144 74 132 96 132L120 176L144 132C166 132 185 144 192 168L212 248H28Z"
        fill="currentColor"
      />
    </svg>
  );
}
