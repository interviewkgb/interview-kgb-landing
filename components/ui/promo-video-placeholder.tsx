"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { VideoModal } from "@/components/ui/video-modal";
import { ProjectorScreen } from "@/components/projector/projector-screen";
import { ProjectorScene } from "@/components/projector/projector-scene";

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
      <ProjectorScreen className={className}>
        {/* Main 16:9 preview viewport */}
        <div className="relative aspect-video w-full overflow-hidden bg-[#050505]">
          {/* Foreground centerpiece play button + copy */}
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

            <div className="mt-3 sm:mt-4 max-w-[340px] px-3.5 py-2 sm:px-4 sm:py-2.5">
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
      </ProjectorScreen>

      {/* Accessible Video Modal with Interview KGB Screening Room */}
      <VideoModal
        isOpen={isVideoOpen}
        onClose={closeModal}
        ariaLabel="Interview KGB Product Walkthrough Video"
        closeLabel="Close video"
        bodyClassName="projector-modal__body"
      >
        <ProjectorScene videoRef={videoRef}>
          {src ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              controls
              playsInline
              preload="auto"
              poster={poster}
            >
              <source src={src} type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          ) : (
            <div className="flex h-full items-center justify-center bg-[#080605] p-6 text-center">
              <p className="font-mono text-sm text-[#D0B68D]">
                Product walkthrough unavailable.
              </p>
            </div>
          )}
        </ProjectorScene>
      </VideoModal>
    </>
  );
}
