
  const stepPosition = scrollProgress * (STEPS.length - 1);
  const activeIndex = Math.min(STEPS.length - 1, Math.floor(stepPosition));

  return (
    <section id="how-it-works" className="mk-roadmap-section">
      <GridBackground tone="neutral" size={64} withSpotlight />
      <div className="mk-roadmap-shell">
        <header className="mk-roadmap-intro">
          <div className="mk-roadmap-eyebrow"><span /> THE INVESTIGATION / MANUAL RESEARCH</div>
          <h2>You could research <span>all of this yourself.</span></h2>
          <p>From company research to a machine-learning-powered question ranking system.</p>
          <div className="mk-roadmap-stats">
            <div className="mk-roadmap-stat"><strong>12</strong><span>RESEARCH SOURCE CATEGORIES</span></div>
            <div className="mk-roadmap-stat__divider" />
            <div className="mk-roadmap-stat"><strong>10</strong><span>INVESTIGATION &amp; ANALYSIS STEPS</span></div>
          </div>
        </header>

        <ol className="mk-roadmap-track" ref={trackRef}>
          {pathGeometry.segments.length > 0 && (
            <svg
              className="mk-roadmap-svg"
              width={pathGeometry.width}
              height={pathGeometry.height}
              viewBox={`0 0 ${pathGeometry.width} ${pathGeometry.height}`}
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {pathGeometry.segments.map((segment, index) => (
                <g key={index}>
                  <path d={segment} className="mk-roadmap-path-base" />
                  <path
                    d={segment}
                    pathLength={100}
                    className="mk-roadmap-path-progress"
                    style={{
                      strokeDasharray: 100,
                      strokeDashoffset: 100 * (1 - Math.max(0, Math.min(1, stepPosition - index))),
                    }}
                  />
                </g>
              ))}
            </svg>
          )}

          {STEPS.map((step, index) => {
            const side = index % 2 === 0 ? "left" : "right";
            const visible = visibleSteps.has(index);
            const active = activeIndex === index;
            const complete = index < activeIndex;
            return (
              <li
                className={`mk-roadmap-row mk-roadmap-row--${side} ${visible ? "is-visible" : ""}`}
                data-roadmap-index={index}
                key={step.number}
              >
                <div className="mk-roadmap-card-slot">
                  <article className="mk-roadmap-card">
                    <div className="mk-roadmap-card__topline">
                      <span className="mk-roadmap-card__step">STEP {step.number} / 10</span>
                      <span className="mk-roadmap-card__status">{complete ? "COMPLETED" : active ? "CURRENT STAGE" : "INVESTIGATION"}</span>
                    </div>
                    <h3>{step.title}</h3>
                    <p className="mk-roadmap-card__description">{step.description}</p>
                    <MiniVisual type={step.visual} />
                  </article>
                </div>
                <div className="mk-roadmap-node-column">
                  <div
                    className={`mk-roadmap-node ${visible ? "is-visible" : ""} ${active ? "is-active" : ""} ${complete ? "is-complete" : ""}`}
                    ref={(element) => { nodeRefs.current[index] = element; }}
                    aria-label={`Step ${step.number}: ${step.title}`}
                    title={`Step ${step.number}: ${step.title}`}
                  >
                    <StepIcon type={step.visual} />
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className={`mk-roadmap-finale ${finalVisible ? "is-visible" : ""}`} data-roadmap-finale ref={finalRef}>
          <div className="mk-roadmap-finale__signal"><span /> INVESTIGATION COMPLETE</div>
          <h2>But who has the <span>time?</span></h2>
          <p>Collecting the data, investigating the company, connecting the evidence and building a ranking model takes serious time and technical work.</p>
          <div className="mk-roadmap-finale__answer">
            <span className="mk-roadmap-finale__arrow" aria-hidden="true">↳</span>
            <div>
              <strong>Interview KGB automates the investigation.</strong>
              <span>Specialized AI agents and machine-learning analysis turn scattered company research into a structured interview intelligence dossier.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
.mk-embeddings__point { align-self: center; justify-self: center; width: 5px; height: 5px; border-radius: 50%; background: #34d399; box-shadow: 0 0 8px rgba(16,185,129,.45); opacity: .65; animation: mk-point-breathe 2.8s ease-in-out infinite alternate; }
.mk-point-1,.mk-point-4 { background: #a3a3a3; box-shadow: none; }
.mk-point-2,.mk-point-5 { background: #60a5fa; box-shadow: 0 0 8px rgba(96,165,250,.3); }
.mk-embeddings__point:nth-child(3n) { transform: translate(3px, -2px); }
.mk-embeddings__point:nth-child(4n) { transform: translate(-2px, 3px); }
.mk-embeddings__vector { position: absolute; padding: 3px 5px; border: 1px solid rgba(16,185,129,.25); border-radius: 4px; background: rgba(5,20,14,.88); color: #b5e8d0; font-size: 7px; white-space: nowrap; }
.mk-embeddings__vector--a { top: 13%; left: 7%; }
.mk-embeddings__vector--b { top: 56%; left: 38%; }
.mk-embeddings__vector--c { right: 5%; bottom: 8%; }
@keyframes mk-point-breathe { from { opacity: .35; } to { opacity: .9; } }

.mk-topics__inputs { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px; }
.mk-topics__inputs span { padding: 7px; border: 1px solid #343c39; border-radius: 5px; background: #111514; color: #aebbb4; font-family: var(--font-geist-mono), monospace; font-size: 7px; text-align: center; }
.mk-topics__connector { display: flex; justify-content: center; gap: 38px; height: 25px; }
.mk-topics__connector i { width: 1px; background: linear-gradient(#5b6e64, rgba(16,185,129,.8)); }
.mk-topics__output { display: grid; gap: 6px; padding: 10px; border: 1px solid rgba(16,185,129,.25); border-radius: 8px; background: rgba(16,185,129,.05); }
.mk-topics__output > span { color: #6b9c84; font-family: var(--font-geist-mono), monospace; font-size: 7px; letter-spacing: .12em; }
.mk-topics__output b { color: #c4e6d3; font-size: 9px; font-weight: 600; }

.mk-ranking__row { display: grid; grid-template-columns: 20px minmax(0, 1fr) minmax(50px, 1.1fr) 22px; align-items: center; gap: 8px; margin-top: 11px; color: #bfc8c3; font-size: 9px; }
.mk-ranking__number { color: #617069; font-family: var(--font-geist-mono), monospace; font-size: 8px; }
.mk-ranking__name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.mk-ranking__track { height: 5px; overflow: hidden; border-radius: 10px; background: #252d29; }
.mk-ranking__track i { display: block; height: 100%; border-radius: inherit; background: linear-gradient(90deg, #087c55, #34d399); }
.mk-ranking__row > b { color: #8ce8bd; font-family: var(--font-geist-mono), monospace; font-size: 8px; text-align: right; }

.mk-ml__tree { display: grid; justify-items: center; padding: 12px 0 4px; }
.mk-ml__node { padding: 7px 12px; border: 1px solid rgba(16,185,129,.34); border-radius: 5px; background: rgba(16,185,129,.09); color: #a8e7c9; font-family: var(--font-geist-mono), monospace; font-size: 8px; }
.mk-ml__branches { display: flex; justify-content: space-between; width: 65%; height: 19px; border-top: 1px solid #53645a; }
.mk-ml__branches i { width: 1px; height: 19px; background: #53645a; }
.mk-ml__leaves { display: flex; flex-wrap: wrap; justify-content: center; gap: 7px; }
.mk-ml__leaves span { padding: 6px 8px; border: 1px solid #333d38; border-radius: 5px; color: #adb8b1; font-family: var(--font-geist-mono), monospace; font-size: 7px; }

.mk-question__topic { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; margin-top: 13px; }
.mk-question__topic span { color: #34d399; font-family: var(--font-geist-mono), monospace; font-size: 7px; letter-spacing: .12em; }
.mk-question__topic b { color: #e2e8e4; font-size: 10px; }
.mk-question blockquote { margin: 11px 0 0; padding: 12px; border-left: 2px solid #10b981; background: rgba(16,185,129,.055); color: #d0d8d3; font-size: 10px; line-height: 1.6; }
.mk-question__sources { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 9px; }
.mk-question__sources span { color: #7f8d85; font-family: var(--font-geist-mono), monospace; font-size: 7px; }

.mk-evaluation__metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 7px; margin-top: 13px; }
.mk-evaluation__metrics > div { display: grid; gap: 5px; padding: 9px 7px; border: 1px solid #303a35; border-radius: 7px; background: #101513; }
.mk-evaluation__metrics b { color: #b3e8cc; font-family: var(--font-geist-mono), monospace; font-size: 8px; }
.mk-evaluation__metrics span { color: #818c85; font-size: 8px; line-height: 1.4; }
.mk-evaluation__loop { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-top: 12px; padding: 9px; border: 1px dashed rgba(16,185,129,.3); border-radius: 7px; color: #89c9a9; font-family: var(--font-geist-mono), monospace; font-size: 7px; }
.mk-evaluation__loop i { color: #34d399; font-size: 16px; font-style: normal; }

.mk-roadmap-finale {
  position: relative;
  max-width: 800px;
  margin: clamp(4rem, 8vw, 7rem) auto 0;
  padding: clamp(26px, 5vw, 48px);
  border: 1px solid rgba(16,185,129,.32);
  border-radius: 20px;
  background: radial-gradient(ellipse at 50% 0%, rgba(16,185,129,.12), transparent 58%), linear-gradient(145deg, #101615, #070909 72%);
  box-shadow: 0 30px 90px rgba(0,0,0,.4), 0 0 50px rgba(16,185,129,.06);
  opacity: 0;
  transform: translateY(30px);
  transition: opacity .8s ease, transform .9s cubic-bezier(.22,1,.36,1);
  text-align: center;
}
.mk-roadmap-finale.is-visible { opacity: 1; transform: translateY(0); }
.mk-roadmap-finale__signal { display: inline-flex; align-items: center; gap: 9px; color: #6ee7b7; font-size: 9px; font-weight: 750; }
.mk-roadmap-finale h2 { margin: 19px 0 0; color: #f4f4f5; font-size: clamp(2.2rem, 5vw, 4rem); font-weight: 800; letter-spacing: -.055em; line-height: 1.04; }
.mk-roadmap-finale h2 span { color: #34d399; }
.mk-roadmap-finale > p { max-width: 620px; margin: 17px auto 0; color: #a1a1aa; font-size: 14px; line-height: 1.75; }
.mk-roadmap-finale__answer { display: flex; align-items: flex-start; gap: 15px; margin-top: 25px; padding: 17px; border: 1px solid rgba(16,185,129,.23); border-radius: 11px; background: rgba(16,185,129,.055); text-align: left; }
.mk-roadmap-finale__arrow { color: #34d399; font-size: 24px; line-height: 1; }
.mk-roadmap-finale__answer > div { display: grid; gap: 6px; }
.mk-roadmap-finale__answer strong { color: #ecfdf5; font-size: 15px; }
.mk-roadmap-finale__answer > div > span { color: #9da9a2; font-size: 12px; line-height: 1.65; }

@media (max-width: 760px) {
  .mk-roadmap-shell { width: min(100% - 32px, 620px); }
  .mk-roadmap-intro { margin-bottom: 48px; }
  .mk-roadmap-row { grid-template-columns: 54px minmax(0, 1fr); column-gap: 10px; min-height: 0; }
  .mk-roadmap-row--left .mk-roadmap-card-slot,
  .mk-roadmap-row--right .mk-roadmap-card-slot { grid-column: 2; grid-row: 1; }
  .mk-roadmap-node-column { grid-column: 1; grid-row: 1; align-items: start; padding-top: 25px; }
  .mk-roadmap-node { width: 42px; height: 42px; box-shadow: 0 0 0 5px rgba(3,3,4,.96), 0 6px 20px rgba(0,0,0,.5); }
  .mk-roadmap-node svg { width: 18px; height: 18px; }
  .mk-roadmap-track { gap: 20px; }
  .mk-roadmap-card { padding: 13px; border-radius: 12px; }
  .mk-roadmap-card__description { font-size: 11px; line-height: 1.55; }
  .mk-source-group__tiles,
  .mk-source-group--company .mk-source-group__tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .mk-source-tile { padding: 5px; gap: 5px; }
  .mk-source-tile__mark { width: 20px; height: 20px; flex-basis: 20px; font-size: 7px; }
  .mk-source-tile__copy strong { font-size: 7.5px; }
  .mk-source-tile__copy small { display: none; }
  .mk-roadmap-stats { width: 100%; justify-content: space-evenly; gap: 12px; padding: 15px 12px; }
  .mk-roadmap-stat > span { font-size: 7px; letter-spacing: .09em; }
  .mk-roadmap-stat__divider { height: 34px; }
  .mk-roadmap-svg { left: 0; }
  .mk-evaluation__metrics { grid-template-columns: 1fr; }
  .mk-evaluation__metrics > div { grid-template-columns: 1fr 1.3fr; align-items: center; }
}

/* Keep focus and active-state accents aligned with the product interface. */
.mk-roadmap-card:focus-within { border-color: rgba(52, 211, 153, .42); }

@media (prefers-reduced-motion: reduce) {
  .mk-roadmap-card-slot,
  .mk-roadmap-node,
  .mk-roadmap-node::before,
  .mk-roadmap-node::after,
  .mk-source-tile,
  .mk-roadmap-path-progress,
  .mk-roadmap-finale,
  .mk-embeddings__point {
    transition: none !important;
    animation: none !important;
  }
  .mk-roadmap-card-slot { opacity: 1; transform: none; }
  .mk-source-tile { opacity: 1; transform: none; }
  .mk-roadmap-finale { opacity: 1; transform: none; }
}





MiniKGB Investigation Roadmap
=============================

Files
-----
- mini-kgb-investigation-roadmap.tsx
- mini-kgb-investigation-roadmap.css

Installation
------------
1. Copy both files into:
   components/sections/

2. In app/page.tsx, import:
   import { MiniKgbInvestigationRoadmap } from "@/components/sections/mini-kgb-investigation-roadmap";

3. Replace the existing ManualResearchSection and WorkflowSection entries with:
   <MiniKgbInvestigationRoadmap />

4. Remove the now-unused imports for ManualResearchSection and WorkflowSection.

The component uses the existing project component:
   @/components/visual/grid-background

The section anchor is #how-it-works, so existing navigation links to that anchor can continue to work.

Behavior
--------
- Ten distinct roadmap milestones.
- Twelve individual source tiles in milestone 01.
- Alternating left/right milestone cards on desktop.
- Single-column timeline on mobile.
- A winding SVG roadmap line advances with natural page scrolling.
- Each milestone has its own line icon, emerald completed state and pulsing active ring.
- Future path remains muted; the traveled path illuminates in emerald.
- Compact roadmap cards and smaller research-source tiles.
- Cards reveal through IntersectionObserver.
- A final "But who has the time?" solution panel appears after milestone 10.
- Reduced-motion styling and fallbacks for browsers without IntersectionObserver/ResizeObserver.

Notes
-----
- The source checklist excludes facial-recognition/reverse-image searching.
- The source tile copy distinguishes publicly available research from candidate-provided recruiter notes.
- The 12 categories are displayed as 12, not 12+, because the component contains exactly 12 tiles.
- Run the host project's lint, typecheck and build after integration. This isolated delivery only received TSX syntax transpilation; it has not been typechecked or browser-tested within the full Next.js repository.