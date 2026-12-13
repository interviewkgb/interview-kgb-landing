"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { ProjectorScreen } from "./projector-screen";
import { ProjectorDevice } from "./projector-device";
import "./projector-scene.css";

interface ProjectorSceneProps {
  children: ReactNode;
  videoRef: RefObject<HTMLVideoElement | null>;
}

const TIMELINE = [
  { at: 150, stage: 0 }, // Screen enters
  { at: 1250, stage: 1 }, // Support extends
  { at: 1900, stage: 2 }, // Fabric unrolls
  { at: 3150, stage: 3 }, // Projector enters
  { at: 4050, stage: 4 }, // Projection activates + reels spin
  { at: 5000, stage: 5 }, // Video begins
] as const;

export function ProjectorScene({ children, videoRef }: ProjectorSceneProps) {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [stage, setStage] = useState(() => (reducedMotion ? 5 : -1));

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      setReducedMotion(media.matches);
      if (media.matches) setStage(5);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const timers = TIMELINE.map(({ at, stage: nextStage }) =>
      window.setTimeout(() => setStage(nextStage), at)
    );

    return () => timers.forEach(window.clearTimeout);
  }, [reducedMotion]);

  // Start playback only after the projection sequence completes.
  useEffect(() => {
    if (stage !== 5) return;

    const video = videoRef.current;
    if (!video) return;

    void video.play().catch(() => {
      // Native controls remain available if browser autoplay is blocked.
    });
  }, [stage, videoRef]);

  // Reset the video when the scene unmounts (modal closes).
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };
  }, [videoRef]);

  const sceneClasses = [
    stage >= 0 && "projector-scene--screen-in",
    stage >= 1 && "projector-scene--stand-up",
    stage >= 2 && "projector-scene--fabric-open",
    stage >= 3 && "projector-scene--projector-in",
    stage >= 4 && "projector-scene--projecting",
    stage >= 5 && "projector-scene--playing",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`projector-scene ${sceneClasses}`} data-stage={stage}>
      {/* Existing Interview KGB archive environment */}
      <div className="projector-scene__room" aria-hidden="true" />
      <div className="projector-scene__atmosphere" aria-hidden="true" />

      {/* Warm amber projection beam */}
      <div className="projector-scene__beam" aria-hidden="true" />

      {/* Screen moves in from the right */}
      <div className="projector-scene__screen-mover">
        <ProjectorScreen className="projector-screen--cinema">
          <div className="projector-scene__video-window">{children}</div>
        </ProjectorScreen>
      </div>

      {/* Projector enters from the left */}
      <div className="projector-scene__device">
        <ProjectorDevice />
      </div>

      {/* Restrained floor lighting */}
      <div className="projector-scene__floor-light" aria-hidden="true" />
    </div>
  );
}
