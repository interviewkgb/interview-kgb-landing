"use client";

import { useState } from "react";
import Link from "next/link";
import { NAVIGATION, PRIMARY_CTA } from "@/data/navigation";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);

  const handleAnchorClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setIsOpen(false);
    if (!href.startsWith("#")) return;
    const target = document.getElementById(href.slice(1));
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", href);
    }
  };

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
            <span className="hidden sm:inline-flex items-center rounded border border-emerald-500/30 bg-emerald-500/10 px-1.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-emerald-300">
              Beta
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
                className={
                  item.highlight
                    ? "inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 shadow-[0_0_16px_rgba(16,185,129,0.2)] transition-all hover:border-emerald-400/70 hover:bg-emerald-500/20 hover:text-emerald-200"
                    : "text-neutral-400 transition-colors hover:text-white focus-visible:text-emerald-400"
                }
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.highlight && (
                  <span className="relative inline-flex h-1.5 w-1.5 shrink-0">
                    <span
                      aria-hidden="true"
                      className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none"
                    />
                    <span
                      aria-hidden="true"
                      className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400"
                    />
                  </span>
                )}
                <span>{item.label}</span>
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
                className={
                  item.highlight
                    ? "flex items-center gap-2 rounded-lg border border-emerald-500/35 bg-emerald-500/10 px-3 py-2.5 text-sm font-semibold text-emerald-300 transition-colors hover:border-emerald-400/60 hover:bg-emerald-500/15 hover:text-emerald-200"
                    : "block rounded-lg px-3 py-2.5 text-sm font-medium text-neutral-300 hover:bg-neutral-900 hover:text-white transition-colors"
                }
                onClick={(e) => handleAnchorClick(e, item.href)}
              >
                {item.highlight && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]"
                  />
                )}
                <span>{item.label}</span>
              </Link>
            ))}
            <div className="pt-2">
              <Link
                href={PRIMARY_CTA.href}
                className="block rounded-lg bg-white py-2.5 text-center text-sm font-semibold text-black hover:bg-neutral-200 transition-colors"
                onClick={(e) => handleAnchorClick(e, PRIMARY_CTA.href)}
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
