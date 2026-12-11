import { cn } from "@/lib/utils";

/**
 * Connected source-signal SVG bridge inspired by SOURCE_SIGNAL_WIRES in
 * 3-interview-kgb.tsx and 5-interview-kgb.tsx.
 *
 * Visualizes scattered inputs converging into structured emerald intelligence.
 * Pure SVG, responsive, respects prefers-reduced-motion.
 */
export function InvestigationConnector({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("relative w-full select-none", className)}
    >
      {/* Desktop horizontal signal trace */}
      <div className="hidden lg:block">
        <svg
          viewBox="0 0 1200 76"
          fill="none"
          className="w-full h-16 overflow-visible"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id="kgb-chaos-to-emerald"
              x1="0%"
              y1="50%"
              x2="100%"
              y2="50%"
            >
              <stop offset="0%" stopColor="#52525b" stopOpacity="0.5" />
              <stop offset="45%" stopColor="#10b981" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#34d399" stopOpacity="1" />
            </linearGradient>
          </defs>

          {/* Base ruled track */}
          <line
            x1="160"
            y1="38"
            x2="1040"
            y2="38"
            stroke="#262626"
            strokeWidth="1.5"
          />

          {/* Multi-strand converging source curves */}
          <path
            d="M 160 18 C 310 18, 430 38, 600 38 C 770 38, 890 38, 1040 38"
            stroke="url(#kgb-chaos-to-emerald)"
            strokeWidth="1.5"
            strokeDasharray="5 9"
            className="animate-signal-dash"
          />
          <path
            d="M 160 58 C 310 58, 430 38, 600 38 C 770 38, 890 38, 1040 38"
            stroke="url(#kgb-chaos-to-emerald)"
            strokeWidth="1.5"
            strokeDasharray="5 9"
            className="animate-signal-dash"
          />
          <line
            x1="160"
            y1="38"
            x2="1040"
            y2="38"
            stroke="url(#kgb-chaos-to-emerald)"
            strokeWidth="2"
          />

          {/* Stage anchor nodes (01 -> 02 -> 03) */}
          <circle
            cx="160"
            cy="38"
            r="6"
            fill="#0a0a0a"
            stroke="#71717a"
            strokeWidth="2"
          />
          <circle cx="160" cy="38" r="2.5" fill="#ededed" />

          <circle
            cx="600"
            cy="38"
            r="8"
            fill="#052e16"
            stroke="#10b981"
            strokeWidth="2"
          />
          <circle cx="600" cy="38" r="3.5" fill="#34d399" />

          <circle
            cx="1040"
            cy="38"
            r="8"
            fill="#052e16"
            stroke="#34d399"
            strokeWidth="2"
          />
          <circle cx="1040" cy="38" r="3.5" fill="#34d399" />
        </svg>
      </div>
    </div>
  );
}
