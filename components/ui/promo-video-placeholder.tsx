"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { VideoModal } from "@/components/ui/video-modal";
import { StaticProjectorDecoration } from "@/components/projector/static-projector-decoration";

export interface PromoVideoPlaceholderProps {
  /** Optional video source. When provided, clicking play opens the modal and
   * plays the <video> with controls. */
  src?: string;
  /** Optional poster image shown before playback. */
  poster?: string;
  className?: string;
}

/**
 * 16:9 cinematic product walkthrough frame with chaos-to-dossier storytelling
 * and an accessible video modal triggered by the central play button.
 */
export function PromoVideoPlaceholder({
  src,
  poster,
  className,
}: PromoVideoPlaceholderProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const playButtonRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const wasOpenRef = useRef(false);

  const closeModal = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsVideoOpen(false);
  }, []);

  const scrollToDossier = useCallback(() => {
    const target =
      document.getElementById("sample-dossier") ??
      document.getElementById("the-dossier");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", "#sample-dossier");
    }
  }, []);

  const handlePreviewDossierClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      event.stopPropagation();
      scrollToDossier();
    },
    [scrollToDossier]
  );

  const handleModalDossierClick = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      closeModal();
      requestAnimationFrame(() => {
        scrollToDossier();
      });
    },
    [closeModal, scrollToDossier]
  );

  // Return focus to the play trigger once the modal closes.
  useEffect(() => {
    if (isVideoOpen) {
      wasOpenRef.current = true;
      return;
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      playButtonRef.current?.focus();
    }
  }, [isVideoOpen]);

  return (
    <>
      <div className={cn("relative isolate overflow-visible", className)}>
        {/* Decorative projector behind the existing preview */}
        <StaticProjectorDecoration />

        <div className="relative z-10 overflow-hidden rounded-2xl border border-neutral-800 bg-[#070709] shadow-[0_32px_100px_rgba(0,0,0,0.9)]">
          {/* Main 16:9 preview viewport */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#050507]">
          {/* Architectural grid & split crimson-to-brass ambient lighting */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
              backgroundSize: "44px 44px",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_48%_55%_at_20%_50%,rgba(225,29,46,0.15)_0%,transparent_70%),radial-gradient(ellipse_52%_60%_at_80%_50%,rgba(212,184,120,0.13)_0%,transparent_72%)]"
          />

          {/* Background visual story silhouette: Left (Chaos tabs) -> Right (Structured Dossier) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden sm:grid sm:grid-cols-12 items-center px-5 lg:px-6 gap-3 opacity-55"
            style={{
              maskImage:
                "linear-gradient(90deg, #000 0%, #000 26%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.15) 58%, #000 74%, #000 100%)",
              WebkitMaskImage:
                "linear-gradient(90deg, #000 0%, #000 26%, rgba(0,0,0,0.15) 42%, rgba(0,0,0,0.15) 58%, #000 74%, #000 100%)",
            }}
          >
            {/* Left side: scattered, lifeless zinc browser cards */}
            <div className="col-span-4 space-y-2.5">
              <div className="rounded-lg border border-zinc-700/60 bg-neutral-950/90 p-2.5 -rotate-2">
                <div className="flex items-center justify-between font-mono text-[9px] text-zinc-400">
                  <span className="truncate">r/cscareerquestions</span>
                  <span className="shrink-0">+41 tabs</span>
                </div>
                <p className="mt-1 text-[10px] text-neutral-400 truncate">
                  Conflicting loop reports
                </p>
              </div>
              <div className="ml-3 rounded-lg border border-zinc-700/50 bg-neutral-950/90 p-2.5 rotate-1">
                <div className="flex items-center justify-between font-mono text-[9px] text-zinc-500">
                  <span>archive-2021.html</span>
                  <span>OUTDATED</span>
                </div>
                <p className="mt-1 text-[10px] text-neutral-500 truncate">
                  Generic Top-50 questions
                </p>
              </div>
            </div>

            {/* Center connecting trace */}
            <div className="col-span-4 flex items-center justify-center">
              <div className="h-px w-full bg-gradient-to-r from-zinc-600/50 via-neutral-700 to-accent-crimson/60" />
            </div>

            {/* Right side: structured noir intelligence dossier */}
            <div className="col-span-4">
              <div className="rounded-xl border border-accent-crimson/30 bg-neutral-950/95 p-2.5 shadow-[0_0_30px_rgba(225,29,46,0.14)]">
                <div className="flex items-center justify-between gap-1 font-mono text-[9px]">
                  <span className="text-accent-brass">DOSSIER · READY</span>
                  <span className="rounded-full border border-accent-brass/25 bg-accent-brass/10 px-1.5 py-0.5 text-accent-brass">
                    Ranked
                  </span>
                </div>
                <p className="mt-1.5 text-[10px] font-medium text-neutral-200 truncate">
                  Signals cross-referenced
                </p>
                <div className="mt-1.5 flex gap-1 font-mono text-[8px] text-neutral-400">
                  <span className="rounded border border-neutral-800 bg-neutral-900 px-1 py-0.5">
                    [1] Stack
                  </span>
                  <span className="rounded border border-neutral-800 bg-neutral-900 px-1 py-0.5">
                    [2] JD
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Subtle edge vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_24%,rgba(0,0,0,0.84)_96%)]"
          />

          {/* Foreground centerpiece play button + overlay copy */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center">
            <button
              ref={playButtonRef}
              type="button"
              onClick={() => setIsVideoOpen(true)}
              aria-label="Play product walkthrough video"
              className="group flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-accent-crimson/50 bg-black/85 shadow-[0_0_40px_rgba(225,29,46,0.3)] transition-all duration-300 hover:scale-105 hover:border-accent-crimson-light/75 hover:shadow-[0_0_52px_rgba(225,29,46,0.44)] cursor-pointer"
            >
              <svg
                className="h-5 w-5 sm:h-6 sm:w-6 translate-x-0.5 text-accent-brass transition-transform duration-300 group-hover:scale-110"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
            </button>

            <div className="mt-3 sm:mt-4 rounded-xl border border-neutral-800/90 bg-black/85 px-3.5 py-2 sm:px-4 sm:py-2.5 backdrop-blur-xs max-w-[340px]">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent-brass">
                Product Walkthrough · Pre-Launch Preview
              </p>
              <p className="mt-1 text-[11px] sm:text-xs text-neutral-300 leading-snug">
                See how scattered company research becomes a ranked interview
                briefing
              </p>
              <Link
                href="#sample-dossier"
                onClick={handlePreviewDossierClick}
                className="mt-1.5 inline-block font-mono text-[10px] text-neutral-400 transition-colors hover:text-accent-brass"
              >
                Try the interactive demo above ↑
              </Link>
            </div>
          </div>
        </div>
        </div>
      </div>

      {/* Accessible Video Modal */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={closeModal}
        ariaLabel="Interview KGB Product Walkthrough Video"
        closeLabel="Close video"
      >
        {src ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            controls
            autoPlay
            playsInline
            preload="metadata"
            poster={poster}
          >
            <source src={src} type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
            <div className="relative max-w-md rounded-xl border border-neutral-800 bg-black/90 p-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-accent-brass">
                Product Walkthrough · Pre-Launch Preview
              </p>
              <p className="mt-2.5 text-sm sm:text-base text-neutral-200 leading-relaxed">
                See how scattered company research becomes a ranked interview
                briefing.
              </p>
              <Link
                href="#sample-dossier"
                onClick={handleModalDossierClick}
                className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-xs font-semibold text-black transition-colors hover:bg-neutral-200"
              >
                <span>Try the interactive demo above</span>
                <span aria-hidden="true">↑</span>
              </Link>
            </div>
          </div>
        )}
      </VideoModal>
    </>
  );
}
