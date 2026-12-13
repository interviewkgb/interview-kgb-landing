import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import "./projector-screen.css";

export interface ProjectorScreenProps {
  children: ReactNode;
  className?: string;
}

/**
 * Static portable tripod projection screen built purely with HTML, JSX, and CSS.
 * Wraps the existing 16:9 video preview inside a light-grey projection fabric,
 * dark side rails, matte-black top/bottom rollers, telescopic pole, and tripod stand.
 */
export function ProjectorScreen({
  children,
  className,
}: ProjectorScreenProps) {
  return (
    <div className={cn("projector-screen", className)}>
      {/* Top cylindrical matte-black roller housing */}
      <div className="projector-screen__top-roller" aria-hidden="true">
        <span className="projector-screen__cap projector-screen__cap--left" />
        <span className="projector-screen__top-bracket" />
        <span className="projector-screen__cap projector-screen__cap--right" />
      </div>

      {/* Screen body: dark side rails + warm light-grey fabric + 16:9 projection area */}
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

      {/* Bottom matte-black weighted roller bar */}
      <div className="projector-screen__bottom-roller" aria-hidden="true">
        <span className="projector-screen__cap projector-screen__cap--left" />
        <span className="projector-screen__cap projector-screen__cap--right" />
      </div>

      {/* Telescopic vertical support pole & 3-leg tripod stand */}
      <div className="projector-screen__stand" aria-hidden="true">
        <div className="projector-screen__pole">
          <span className="projector-screen__clutch" />
        </div>

        <div className="projector-screen__tripod">
          <span className="projector-screen__hub" />

          <div className="projector-screen__leg projector-screen__leg--left">
            <span className="projector-screen__foot" />
          </div>
          <div className="projector-screen__leg projector-screen__leg--center">
            <span className="projector-screen__foot" />
          </div>
          <div className="projector-screen__leg projector-screen__leg--right">
            <span className="projector-screen__foot" />
          </div>

          <span className="projector-screen__floor-shadow" />
        </div>
      </div>
    </div>
  );
}
