"use client";

import { cn } from "@/lib/utils";

export interface TestimonialVideoProps {
  /** Configurable video source. When unset, a non-functional placeholder is
   * shown — no fake media URLs are invented. */
  src?: string;
  poster?: string;
  className?: string;
}

/**
 * Responsive testimonial video with consistent 16:9 aspect ratio, native
 * controls (no autoplay) and lazy loading. Falls back to a styled placeholder
 * when no source is configured.
 */
export function TestimonialVideo({ src, poster, className }: TestimonialVideoProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-xl border border-border bg-black/40 aspect-video", className)}>
      {src ? (
        <video
          className="absolute inset-0 w-full h-full object-cover"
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
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <div className="relative z-10 w-12 h-12 rounded-full border border-border/60 bg-black/60 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-text-secondary ml-[2px]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <polygon points="5 3 19 12 5 21 5 3" />
              </svg>
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-transparent to-transparent">
            <p className="font-mono text-xs font-semibold tracking-widest text-text-muted uppercase">
              video testimonial · source to be configured
            </p>
          </div>
        </>
      )}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,transparent_30%,rgba(0,0,0,0.35)_70%,transparent)] pointer-events-none" />
    </div>
  );
}

export interface TestimonialCardProps extends TestimonialVideoProps {
  name: string;
  title: string;
  quote: string;
}

export function TestimonialCard({ src, poster, name, title, quote }: TestimonialCardProps) {
  return (
    <div className="flex flex-col gap-4">
      <TestimonialVideo src={src} poster={poster} />
      <div>
        <p className="text-base font-semibold text-text-primary">{name}</p>
        <p className="mt-0.5 text-xs font-mono text-text-muted uppercase tracking-tighter">
          {title}
        </p>
      </div>
      <blockquote className="mt-1 italic text-text-secondary leading-relaxed">
        “{quote}”
      </blockquote>
    </div>
  );
}
