"use client";

import { cn } from "@/lib/utils";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "emerald" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
}

/**
 * Shared button aligned with rp-interviews-investigator/frontend:
 * - primary: high-contrast white button (`bg-white text-black hover:bg-neutral-200`)
 * - emerald: emerald conversion button (`bg-emerald-500 text-neutral-950`)
 * - outline: neutral-800 product control (`border-neutral-800 bg-neutral-900/50`)
 * - ghost: minimal hover state
 */
export function Button({
  className,
  variant = "primary",
  size = "md",
  disabled,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-accent-emerald focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-45";

  const variants = {
    primary:
      "bg-white text-black hover:bg-neutral-200 shadow-sm",
    emerald:
      "bg-accent-emerald text-neutral-950 hover:bg-accent-emerald-light shadow-[0_0_24px_rgba(16,185,129,0.22)]",
    ghost:
      "bg-transparent text-neutral-300 hover:bg-neutral-900 hover:text-white border border-transparent",
    outline:
      "border border-neutral-800 bg-neutral-900/50 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-800 hover:text-white",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-sm",
  };

  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled}
      {...props}
    />
  );
}
