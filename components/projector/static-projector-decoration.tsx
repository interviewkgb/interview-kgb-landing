import "./static-projector-decoration.css";

/**
 * Static, understated film projector illustration placed behind the
 * product walkthrough video preview (no animation or beam).
 */
export function StaticProjectorDecoration() {
  return (
    <svg
      className="static-projector-decoration"
      viewBox="0 0 360 280"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Main projector body */}
      <image
        href="/projector-animation/projector.svg"
        x="0"
        y="0"
        width="360"
        height="280"
      />

      {/* Left reel */}
      <image
        href="/projector-animation/flick-reel.svg"
        x="42"
        y="28"
        width="120"
        height="120"
      />

      {/* Right reel */}
      <image
        href="/projector-animation/flick-reel.svg"
        x="158"
        y="28"
        width="120"
        height="120"
      />
    </svg>
  );
}
