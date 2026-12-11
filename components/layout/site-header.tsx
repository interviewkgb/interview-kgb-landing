"use client";

import { useState } from "react";
import Link from "next/link";
import { NAVIGATION, PRIMARY_CTA } from "@/data/navigation";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky z-40 top-0 border-b border-border/50 bg-black/60 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <Link
            href="#"
            className="flex items-center gap-2 font-mono text-sm font-bold tracking-widest text-text-primary uppercase"
            title="Interview KGB"
          >
            INTERVIEW<span className="text-accent-emerald"> KGB</span>
          </Link>

          <nav
            className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase"
            aria-label="Main navigation"
          >
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-text-secondary transition-colors hover:text-text-primary focus-visible:text-accent-emerald"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={PRIMARY_CTA.href}
              className="px-4 py-2 rounded border border-border text-text-primary hover:bg-white/5 focus-visible:outline-none"
              onClick={() => setIsOpen(false)}
            >
              {PRIMARY_CTA.label}
            </Link>
          </nav>

          <div className="flex items-center gap-3 md:hidden">
            <button
              type="button"
              className="md:hidden flex h-9 w-9 items-center justify-center rounded border border-border text-text-primary hover:bg-white/5 focus-visible:outline-accent-emerald"
              aria-label="Open main menu"
              aria-expanded={isOpen}
              onClick={() => setIsOpen((prev) => !prev)}
            >
              <svg
                className="w-5 h-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 12h18M3 6h18M3 18h18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border/60 bg-black/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-2">
            {NAVIGATION.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-2.5 text-sm font-semibold text-text-secondary hover:text-text-primary transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={PRIMARY_CTA.href}
              className="mt-2 block py-2.5 rounded bg-accent-emerald text-accent-emerald-dark text-center text-sm font-semibold hover:bg-accent-emerald/90 transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {PRIMARY_CTA.label}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
