"use client";

import { useState } from "react";
import Link from "next/link";
import { NAVIGATION, PRIMARY_CTA } from "@/data/navigation";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-black/80 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            href="#hero"
            className="flex items-center gap-2.5 text-white"
            title="Interview KGB"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]"
            />
            <span className="text-base font-semibold tracking-tight">
              Interview<span className="text-emerald-400">KGB</span>
            </span>
            <span className="hidden sm:inline-flex items-center rounded border border-neutral-800 bg-neutral-900/80 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-neutral-400">
              Pre-Launch
            </span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-7 text-xs font-medium"
            aria-label="Main navigation"
          >
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-neutral-400 transition-colors hover:text-white focus-visible:text-emerald-400"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={PRIMARY_CTA.href}
              className="inline-flex items-center justify-center rounded-lg bg-white px-3.5 py-1.5 text-xs font-semibold text-black shadow-sm transition-colors hover:bg-neutral-200"
              onClick={() => setIsOpen(false)}
            >
              {PRIMARY_CTA.label}
            </Link>
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900/60 text-neutral-200 hover:border-neutral-700 hover:text-white"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {isOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-neutral-800/80 bg-black/95">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-4 space-y-1.5">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href={PRIMARY_CTA.href}
                className="block rounded-lg bg-white py-2.5 text-center text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {PRIMARY_CTA.label}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
