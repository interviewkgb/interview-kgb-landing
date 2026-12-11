"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle section entrance transition. Fades the section in as soon as its top
 * edge enters the viewport (using a low threshold so tall sections like the
 * Intelligence Dossier reveal reliably on small viewports).
 * Fully disabled under prefers-reduced-motion: reduce.
 */
export function Reveal({
  children,
  id,
  className,
  threshold = 0.01,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  const prefersReducedMotion =
    typeof matchMedia === "function" &&
    matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [visible, setVisible] = useState(prefersReducedMotion);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold, rootMargin: "0px 0px -4% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [prefersReducedMotion, threshold]);

  return (
    <section
      ref={ref}
      id={id}
      className={`reveal ${visible ? "visible" : ""} ${className ?? ""}`}
    >
      {children}
    </section>
  );
}
