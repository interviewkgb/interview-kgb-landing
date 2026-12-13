import "./projector-device.css";

/**
 * Animated vintage film projector composed from the supplied SVG layers:
 * body + two independently spinning film reels sharing one 800x600 coordinate space.
 */
export function ProjectorDevice() {
  return (
    <svg
      className="projector-device"
      viewBox="0 0 800 600"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Connecting film strip */}
      <line
        x1="315"
        y1="224"
        x2="435"
        y2="218"
        stroke="#402C28"
        strokeWidth="15"
      />

      {/* Projector body */}
      <image
        href="/projector/projector-without-flicks-and-light.svg"
        x="112"
        y="248"
        width="576"
        height="262"
        preserveAspectRatio="none"
      />

      {/* Left spinning reel */}
      <image
        className="projector-device__reel projector-device__reel--left"
        href="/projector/flick.svg"
        x="119"
        y="117"
        width="228"
        height="228"
      />

      {/* Right spinning reel */}
      <image
        className="projector-device__reel projector-device__reel--right"
        href="/projector/flick.svg"
        x="403"
        y="102"
        width="228"
        height="228"
      />
    </svg>
  );
}
