import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps {
  /** Eyebrow label, e.g. "01 // THE PROBLEM". */
  label: string;
  /** Main section headline. Rendered as an h2 (page-level h1 lives in the hero). */
  heading: string;
  /** Optional supporting description. */
  description?: string | ReactNode;
  className?: string;
}

export function SectionHeading({
  label,
  heading,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mx-auto max-w-4xl", className)}>
      <span className="inline-block mb-2 font-mono text-xs font-semibold tracking-widest text-accent-emerald uppercase">
        {label}
      </span>
      <h2 className="mb-3 text-3xl md:text-4xl font-bold tracking-tight text-text-primary">
        {heading}
      </h2>
      {description && (
        <p className="max-w-xl text-lg text-text-secondary leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
