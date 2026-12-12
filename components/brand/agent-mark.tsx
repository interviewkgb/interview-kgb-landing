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
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn(
        "shrink-0 transition-all",
        active && "drop-shadow-[0_0_8px_rgba(225,29,46,0.65)]",
        className
      )}
    >
      <path
        d="M11.6 3L16 4.6L20.4 3L21.9 8.5H10.1L11.6 3Z"
        fill="currentColor"
      />
      <path
        d="M8.5 10.4H23.5L25.5 12.6H6.5L8.5 10.4Z"
        fill="currentColor"
      />
      <path
        d="M10.6 14.2H21.4L20.6 17.1H17.2L16.6 15.2H15.4L14.8 17.1H11.4L10.6 14.2Z"
        fill="currentColor"
      />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M7.4 15.2L16 22L24.6 15.2L22.6 22L27.8 23.8L28.8 29H3.2L4.2 23.8L9.4 22L7.4 15.2ZM16 23.2L17.1 25L16 27.6L14.9 25L16 23.2Z"
        fill="currentColor"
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
