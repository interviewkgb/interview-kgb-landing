import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./projector-screen.css";

export interface ProjectorScreenProps {
  children: ReactNode;
  className?: string;
}

/**
 * Minimalist architectural tripod projection screen built purely with HTML/CSS.
 * Shared identically between the landing preview and the video modal.
 */
export function ProjectorScreen({
  children,
  className,
}: ProjectorScreenProps) {
  return (
    <div className={cn("projector-screen", className)}>
      {/* Top 5px flat charcoal roller */}
      <div className="projector-screen__top-roller" aria-hidden="true" />

      {/* Screen body: 4px side rails + #050505 projection surface */}
      <div className="projector-screen__body">
        <span
          className="projector-screen__rail projector-screen__rail--left"
          aria-hidden="true"
        />
        <div className="projector-screen__fabric">
          <div className="projector-screen__surface">{children}</div>
        </div>
        <span
          className="projector-screen__rail projector-screen__rail--right"
          aria-hidden="true"
        />
      </div>

      {/* Bottom 5px flat charcoal bar */}
      <div className="projector-screen__bottom-roller" aria-hidden="true" />

      {/* 4px central support pole & 3-leg tripod (lines only, no square joints/feet) */}
      <div className="projector-screen__stand" aria-hidden="true">
        <div className="projector-screen__pole" />
        <div className="projector-screen__tripod">
          <div className="projector-screen__leg projector-screen__leg--left" />
          <div className="projector-screen__leg projector-screen__leg--center" />
          <div className="projector-screen__leg projector-screen__leg--right" />
        </div>
      </div>
    </div>
  );
}
