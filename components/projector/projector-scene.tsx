"use client";

import { useEffect, useState, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { ProjectorScreen } from "./projector-screen";
import "./projector-scene.css";

interface ProjectorSceneProps {
  children: ReactNode;
  videoRef: RefObject<HTMLVideoElement | null>;
}

const SCREEN_ENTER_MS = 650;

export function ProjectorScene({ children, videoRef }: ProjectorSceneProps) {
  const [reducedMotion, setReducedMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
  const [ready, setReady] = useState(() => reducedMotion);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      setReducedMotion(media.matches);
      if (media.matches) setReady(true);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;

    const timer = window.setTimeout(() => {
      setReady(true);
    }, 50);

    return () => window.clearTimeout(timer);
  }, [reducedMotion]);

  // Start playback once the screen settles (~650ms, or immediately under reduced-motion).
  useEffect(() => {
    if (!ready) return;

    const delay = reducedMotion ? 0 : SCREEN_ENTER_MS;
    const playTimer = window.setTimeout(() => {
      const video = videoRef.current;
      if (!video) return;
      void video.play().catch(() => {
        // Native controls remain available if browser autoplay is blocked.
      });
    }, delay);

    return () => window.clearTimeout(playTimer);
  }, [ready, reducedMotion, videoRef]);

  // Reset the video when the modal closes / scene unmounts.
  useEffect(() => {
    const video = videoRef.current;
    return () => {
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
    };
  }, [videoRef]);

  return (
    <div
      className={cn("projector-scene", ready && "projector-scene--ready")}
      data-ready={ready ? "true" : "false"}
    >
      <div className="projector-scene__screen-mover">
        <ProjectorScreen className="projector-screen--modal">
          <div className="projector-scene__video-window">{children}</div>
        </ProjectorScreen>
      </div>
    </div>
  );
}
