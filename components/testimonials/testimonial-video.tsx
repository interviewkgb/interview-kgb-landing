"use client";

import { cn } from "@/lib/utils";

export interface TestimonialVideoProps {
  /** Configurable video source. When unset, a non-functional placeholder is
   * shown — no fake media URLs are invented. */
  src?: string;
  poster?: string;
  indexLabel?: string;
  className?: string;
}

/**
 * Responsive testimonial video with consistent 16:9 aspect ratio, native
 * controls (no autoplay) and application-inspired dark dossier framing.
 */
export function TestimonialVideo({
  src,
  poster,
  indexLabel,
  className,
}: TestimonialVideoProps) {
  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden rounded-lg border border-neutral-800 bg-[#060608]",
        className
      )}
    >
      {src ? (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          controls
          playsInline
          preload="metadata"
          poster={poster}
        >
          <source src={src} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(225,29,46,0.10)_0%,transparent_70%)]"
          />

          {indexLabel && (
            <div className="absolute top-3 left-3 rounded border border-neutral-800 bg-black/80 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-brass">
              {indexLabel}
            </div>
          )}

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-neutral-700/80 bg-black/80 text-neutral-300">
              <svg
                className="h-4 w-4 translate-x-[1px]"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 border-t border-neutral-800/70 bg-black/80 px-3 py-1.5">
            <p className="font-mono text-[10px] uppercase tracking-wider text-neutral-500">
              Video testimonial · media slot ready
            </p>
          </div>
        </>
      )}
    </div>
  );
}

export interface TestimonialCardProps extends TestimonialVideoProps {
  name: string;
  title: string;
  quote: string;
  linkedinUrl?: string;
}

export function TestimonialCard({
  src,
  poster,
  indexLabel,
  name,
  title,
  quote,
  linkedinUrl,
}: TestimonialCardProps) {
  return (
    <article className="flex flex-col justify-between rounded-xl border border-neutral-800/80 bg-neutral-950/70 p-6 transition-colors hover:border-neutral-700/80">
      <div>
        {src ? (
          <TestimonialVideo
            src={src}
            poster={poster}
            indexLabel={indexLabel}
            className="mb-5"
          />
        ) : (
          <div className="mb-4 flex items-center justify-between gap-2">
            <span className="inline-flex items-center rounded-full border border-accent-brass/25 bg-accent-brass/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-accent-brass">
              Rockstar Programmer Mentoring Client
            </span>
          </div>
        )}

        <blockquote className="text-sm sm:text-base leading-relaxed text-neutral-200">
          &ldquo;{quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3 border-t border-neutral-800/70 pt-3.5">
        <div>
          <p className="text-sm font-semibold text-white">{name}</p>
          <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
            {title}
          </p>
        </div>
        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 rounded border border-neutral-800 bg-neutral-900/70 px-2 py-1 font-mono text-[10px] uppercase tracking-wider text-neutral-300 transition-colors hover:border-accent-brass/40 hover:text-accent-brass"
          >
            LinkedIn ↗
          </a>
        )}
      </div>
    </article>
  );
}
