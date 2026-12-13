"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

export interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  ariaLabel: string;
  closeLabel?: string;
  title?: string;
  children: ReactNode;
  bodyClassName?: string;
}

/**
 * Accessible video modal shell adapted from Rockstar Programmer's Modal.tsx
 * pattern (portal to document.body, backdrop & Escape close, body scroll lock,
 * and auto-focused upper-right close button) styled for Interview KGB.
 */
export function VideoModal({
  isOpen,
  onClose,
  ariaLabel,
  closeLabel = "Close video",
  title = "InterviewKGB // Product Briefing",
  children,
  bodyClassName,
}: VideoModalProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      const overlays = document.querySelectorAll("[data-ikgb-modal-overlay]");
      if (
        overlays.length > 0 &&
        overlays[overlays.length - 1] !== overlayRef.current
      ) {
        return;
      }

      onClose();
    };

    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return createPortal(
    <div
      ref={overlayRef}
      data-ikgb-modal-overlay
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="relative flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#050505] shadow-[0_32px_100px_rgba(0,0,0,0.95)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-neutral-800/80 bg-neutral-950/95 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5 font-mono text-[11px]">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-accent-brass shadow-[0_0_8px_rgba(212,184,120,0.65)]"
            />
            <span className="font-semibold uppercase tracking-[0.16em] text-neutral-200">
              {title}
            </span>
          </div>

          <button
            type="button"
            aria-label={closeLabel}
            onClick={onClose}
            autoFocus
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900/80 text-neutral-300 transition-colors hover:border-neutral-700 hover:bg-neutral-800 hover:text-white"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div
          className={cn(
            "relative aspect-video w-full bg-[#050507]",
            bodyClassName
          )}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
