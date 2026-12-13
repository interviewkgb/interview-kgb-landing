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
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-black/88 p-4 sm:p-8 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className="relative w-full max-w-6xl overflow-visible bg-transparent"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Floating neutral-grey close control outside the screen silhouette */}
        <button
          type="button"
          aria-label={closeLabel}
          onClick={onClose}
          autoFocus
          className="absolute -top-10 right-0 sm:-top-2 sm:right-0 z-20 inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-700 bg-neutral-900/90 text-neutral-300 transition-colors hover:border-neutral-500 hover:bg-neutral-800 hover:text-white cursor-pointer"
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

        <div
          className={cn(
            "relative aspect-video w-full bg-transparent",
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
