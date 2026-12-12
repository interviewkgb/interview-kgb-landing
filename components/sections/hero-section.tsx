"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { GridBackground } from "@/components/visual/grid-background";
import { ZephyrInvestigationDemo } from "@/components/dossier/zephyr-investigation-demo";
import { VideoModal } from "@/components/ui/video-modal";

export function HeroSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const closeModal = useCallback(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setIsVideoOpen(false);
  }, []);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-neutral-900 bg-black pt-7 pb-12 lg:pt-8 lg:pb-16"
    >
      <GridBackground tone="emerald" size={64} />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Top Scarcity Pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
            <span className="relative inline-flex h-2 w-2 shrink-0">
              <span
                aria-hidden="true"
                className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"
              />
            </span>
            <span>Free during beta. Limited to 50 early testers.</span>
          </div>

          {/* Main Headline */}
          <h1 className="mt-4 max-w-4xl text-balance text-[clamp(2rem,3.6vw,3.25rem)] font-bold leading-[1.06] tracking-[-0.035em] text-white">
            You don&apos;t need to learn 500 interview questions.{" "}
            <span className="text-emerald-400">You need the right 25.</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-3.5 max-w-2xl text-sm sm:text-base leading-relaxed text-neutral-300">
            Stop guessing what your next interview will cover. Discover the
            questions most likely to come up based on company-specific research
            and real candidate experiences.
          </p>

          {/* Compact Action Row */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="#early-access"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/70 px-5 py-2.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
            >
              <span>Get Free Beta Access</span>
              <span aria-hidden="true">→</span>
            </Link>
            <button
              type="button"
              onClick={() => setIsVideoOpen(true)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/70 px-5 py-2.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white cursor-pointer"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-3.5 w-3.5 text-emerald-400"
              >
                <polygon points="6 4 20 12 6 20 6 4" />
              </svg>
              <span>Watch Walkthrough</span>
            </button>
          </div>

          {/* Product-First Interactive Demo Above the Fold */}
          <div
            id="sample-dossier"
            className="relative mt-7 w-full max-w-5xl scroll-mt-24 text-left"
          >
            {/* Focused radial emerald spotlight bloom lifting the demo off the black canvas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-6 -top-8 -bottom-10 -z-10 rounded-[36px] bg-[radial-gradient(ellipse_78%_72%_at_50%_54%,rgba(16,185,129,0.22),rgba(16,185,129,0.08)_46%,transparent_76%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 -top-2 bottom-0 -z-10 rounded-3xl bg-[radial-gradient(ellipse_62%_60%_at_50%_50%,rgba(52,211,153,0.12),transparent_72%)] blur-xl"
            />
            <ZephyrInvestigationDemo />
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
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          controls
          autoPlay
          playsInline
          preload="metadata"
        >
          <source src="/FIRST%20EXPORT.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </VideoModal>
    </section>
  );
}
