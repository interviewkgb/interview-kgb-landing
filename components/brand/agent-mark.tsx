import { cn } from "@/lib/utils";

export interface AgentMarkProps {
  className?: string;
  size?: number;
  active?: boolean;
}

/**
 * Minimalist geometric noir intelligence agent emblem (fedora brim + shadowed
 * collar silhouette with subtle crimson lapel cue — zero political symbols).
 */
export function AgentMark({
  className,
  size = 22,
  active = false,
}: AgentMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 transition-all",
        active && "drop-shadow-[0_0_8px_rgba(225,29,46,0.65)]",
        className
      )}
    >
      {/* Fedora crown */}
      <path
        d="M7.5 10.5L9 5.8C9.2 5.2 9.7 4.8 10.3 4.8H13.7C14.3 4.8 14.8 5.2 15 5.8L16.5 10.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Fedora brim in Brass Gold */}
      <path
        d="M3.75 11.2C8.5 10.15 15.5 10.15 20.25 11.2"
        stroke="#D4B878"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Shadowed shoulders / upturned collar */}
      <path
        d="M5.5 19.5C6.3 16 8.9 14.4 12 14.4C15.1 14.4 17.7 16 18.5 19.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Subtle Noir Crimson lapel / tie cue */}
      <path
        d="M9.75 14.6L12 18.4L14.25 14.6"
        stroke="#EF233C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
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
