import "./projector-device.css";

/**
 * Animated film projector composed from the minimalist SVG layers:
 * projection beam + projector body + two independently spinning film reels
 * sharing one 568x368 coordinate space.
 */
export function ProjectorDevice() {
  return (
    <svg
      className="projector-device"
      viewBox="0 0 568 368"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Projection beam behind the projector */}
      <image
        className="projector-device__light"
        href="/projector-animation/light.svg"
        x="328"
        y="0"
        width="240"
        height="368"
      />

      {/* Main projector body */}
      <image
        href="/projector-animation/projector.svg"
        x="0"
        y="0"
        width="360"
        height="280"
      />

      {/* Left spinning reel */}
      <image
        className="projector-device__reel projector-device__reel--left"
        href="/projector-animation/flick-reel.svg"
        x="42"
        y="28"
        width="120"
        height="120"
      />

      {/* Right spinning reel */}
      <image
        className="projector-device__reel projector-device__reel--right"
        href="/projector-animation/flick-reel.svg"
        x="158"
        y="28"
        width="120"
        height="120"
      />
    </svg>
  );
}
