"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Subtle section entrance transition. Fades the section in when it enters the
 * viewport. Fully disabled under prefers-reduced-motion: reduce.
 */
export function Reveal({
  children,
  id,
  className,
  threshold = 0.12,
}: {
  children: React.ReactNode;
  id?: string;
  className?: string;
  threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  // Initialize visible based on reduced-motion preference to avoid calling
  // setState synchronously inside an effect (which triggers cascading renders).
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
      { threshold, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [prefersReducedMotion, threshold]);

  return (
    <div
      ref={ref}
      id={id}
      className={`reveal ${visible ? "visible" : ""} ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
