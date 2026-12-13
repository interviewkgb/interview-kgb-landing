import "./static-projector-decoration.css";

/**
 * Static, understated vintage projector illustration placed behind the
 * product walkthrough video preview (Step 1: no animation or beam).
 */
export function StaticProjectorDecoration() {
  return (
    <svg
      className="static-projector-decoration"
      viewBox="0 0 800 600"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Film connecting the two reels */}
      <line
        x1="315"
        y1="224"
        x2="435"
        y2="218"
        stroke="#402C28"
        strokeWidth="15"
      />

      {/* Main projector body */}
      <image
        href="/projector/projector-without-flicks-and-light.svg"
        x="112"
        y="248"
        width="576"
        height="262"
      />

      {/* Left reel */}
      <image
        href="/projector/flick.svg"
        x="119"
        y="117"
        width="228"
        height="228"
      />

      {/* Right reel */}
      <image
        href="/projector/flick.svg"
        x="403"
        y="102"
        width="228"
        height="228"
      />
    </svg>
  );
}
