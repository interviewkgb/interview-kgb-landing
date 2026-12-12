        { threshold: 0.12 }
      );
      finalObserver.observe(final);
    }

    return () => {
      observer.disconnect();
      finalObserver?.disconnect();
    };
  }, []);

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
              {/* Always-visible emerald lead-in: the route starts above step 01. */}
              <path d={pathGeometry.lead} className="mk-roadmap-path-base" />
              <path d={pathGeometry.lead} className="mk-roadmap-path-progress mk-roadmap-path-progress--lead" />
              <circle
                cx={pathGeometry.start.x}
                cy={pathGeometry.start.y}
                r="4.5"
                className="mk-roadmap-origin"
              />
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


.mk-roadmap-stat strong span { color: #34d399; }
.mk-roadmap-stat > span { color: #777f80; font-size: 8px; font-weight: 650; }
.mk-roadmap-stat__divider { width: 1px; height: 40px; background: #343839; }

.mk-roadmap-track {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: clamp(24px, 3.8vw, 42px);
  margin: 0;
  padding: 0;
  list-style: none;
}

.mk-roadmap-svg {
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: visible;
  pointer-events: none;
}

.mk-roadmap-path-base,
.mk-roadmap-path-progress {
  fill: none;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.mk-roadmap-path-base {
  stroke: rgba(125, 139, 132, .32);
  stroke-width: 3;
  stroke-dasharray: 3 10;
}

.mk-roadmap-path-progress {
  stroke: #34d399;
  stroke-width: 3.5;
  filter: drop-shadow(0 0 5px rgba(16, 185, 129, .52));
  transition: stroke-dashoffset .12s linear;
}
.mk-roadmap-path-progress--lead { stroke-dasharray: none; stroke-dashoffset: 0; }
.mk-roadmap-origin { fill: #34d399; stroke: rgba(52,211,153,.25); stroke-width: 7px; filter: drop-shadow(0 0 7px rgba(16,185,129,.65)); }

.mk-roadmap-row {
  position: relative;
  z-index: 1;
  display: grid;
  grid-template-columns: minmax(0, 1fr) 220px minmax(0, 1fr);
  align-items: center;
  min-height: 150px;
}

.mk-roadmap-row--left .mk-roadmap-card-slot { grid-column: 1; justify-self: end; }
.mk-roadmap-row--right .mk-roadmap-card-slot { grid-column: 3; justify-self: start; }
.mk-roadmap-node-column { grid-column: 2; grid-row: 1; display: flex; justify-content: center; align-items: center; min-height: 100%; position: relative; z-index: 2; transition: transform .55s cubic-bezier(.22,1,.36,1); }
/* Offset each milestone away from its adjacent card. The SVG follows the
   measured node centers, producing a clear alternating serpentine route. */
.mk-roadmap-row--left .mk-roadmap-node-column { transform: translateX(70px); }
.mk-roadmap-row--right .mk-roadmap-node-column { transform: translateX(-70px); }

.mk-roadmap-card-slot {
  width: min(100%, 410px);
  min-width: 0;
  opacity: 0;
  transform: translateY(28px);
  transition: opacity .65s ease, transform .75s cubic-bezier(.22, 1, .36, 1);
}
.mk-roadmap-row.is-visible .mk-roadmap-card-slot { opacity: 1; transform: translateY(0); }

.mk-roadmap-card {
  position: relative;
  overflow: hidden;
  padding: clamp(15px, 1.8vw, 21px);
  border: 1px solid #292e30;
  border-radius: 17px;
  background:
    radial-gradient(ellipse at 100% 0%, rgba(16, 185, 129, .075), transparent 46%),
    linear-gradient(145deg, rgba(17, 20, 21, .98), rgba(7, 8, 9, .98));
  box-shadow: 0 22px 60px rgba(0, 0, 0, .28), inset 0 1px rgba(255,255,255,.035);
  transition: border-color .35s ease, box-shadow .35s ease;
}

.mk-roadmap-row.is-visible .mk-roadmap-card { border-color: rgba(69, 83, 79, .9); }
.mk-roadmap-row .mk-roadmap-card:hover { border-color: rgba(16, 185, 129, .4); box-shadow: 0 22px 60px rgba(0,0,0,.3), 0 0 30px rgba(16,185,129,.055); }
.mk-roadmap-card::before { content: ""; position: absolute; inset: 0 auto 0 0; width: 2px; background: linear-gradient(180deg, transparent, rgba(16,185,129,.45), transparent); opacity: .65; }

.mk-roadmap-card__topline { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.mk-roadmap-card__step { color: #34d399; font-size: 9px; font-weight: 750; }
.mk-roadmap-card__status { color: #666f70; font-size: 8px; white-space: nowrap; }
.mk-roadmap-card h3 { margin: 0; color: #f4f4f5; font-size: clamp(1.08rem, 1.45vw, 1.32rem); font-weight: 700; letter-spacing: -.035em; line-height: 1.22; }
.mk-roadmap-card__description { margin: 8px 0 0; color: #a4aaab; font-size: 12px; line-height: 1.58; }

.mk-roadmap-node {
  position: relative;
  z-index: 2;
  display: grid;
  width: 54px;
  height: 54px;
  place-items: center;
  border: 1px solid rgba(111, 128, 120, .52);
  border-radius: 50%;
  background: radial-gradient(circle at 35% 25%, #202725, #080b0a 72%);
  box-shadow: 0 0 0 7px rgba(3, 3, 4, .96), 0 8px 22px rgba(0,0,0,.52), inset 0 1px rgba(255,255,255,.08);
  color: #65716b;
  opacity: .72;
  transition: color .35s ease, border-color .35s ease, background .35s ease, box-shadow .35s ease, transform .35s ease, opacity .35s ease;
}

.mk-roadmap-node svg { width: 21px; height: 21px; transition: filter .35s ease, transform .35s ease; }
.mk-roadmap-node.is-visible { opacity: 1; }
.mk-roadmap-node.is-complete { opacity: 1; color: #34d399; border-color: rgba(16,185,129,.7); background: radial-gradient(circle at 35% 25%, #124b37, #062219 75%); box-shadow: 0 0 0 7px rgba(3,3,4,.96), 0 0 17px rgba(16,185,129,.12), inset 0 1px rgba(255,255,255,.12); }
.mk-roadmap-node.is-active { opacity: 1; color: #ecfdf5; border-color: #6ee7b7; background: radial-gradient(circle at 35% 25%, #126344, #04251a 75%); box-shadow: 0 0 0 7px rgba(3,3,4,.96), 0 0 26px rgba(16,185,129,.32), inset 0 1px rgba(255,255,255,.2); transform: scale(1.06); }
.mk-roadmap-node.is-active svg { filter: drop-shadow(0 0 5px rgba(110,231,183,.75)); transform: scale(1.06); }
.mk-roadmap-node::before,
.mk-roadmap-node::after { content: ""; position: absolute; inset: -8px; border: 1px solid rgba(52,211,153,0); border-radius: inherit; opacity: 0; pointer-events: none; }
.mk-roadmap-node.is-active::before { animation: mk-node-pulse 2.25s cubic-bezier(.16,1,.3,1) infinite; }
.mk-roadmap-node.is-active::after { inset: -15px; animation: mk-node-pulse 2.25s cubic-bezier(.16,1,.3,1) .75s infinite; }
@keyframes mk-node-pulse { 0% { transform: scale(.82); opacity: .85; border-color: rgba(52,211,153,.72); } 78%,100% { transform: scale(1.22); opacity: 0; border-color: rgba(52,211,153,.18); } }

/* Mini visualizations */
.mk-visual { position: relative; overflow: hidden; margin-top: 15px; padding: 10px; border: 1px solid #282f30; border-radius: 11px; background: rgba(3, 5, 5, .72); }
.mk-visual__label { display: flex; align-items: center; justify-content: space-between; gap: 8px; color: #77817e; font-size: 8px; font-weight: 700; }
.mk-visual__label > span { color: #4d5a55; font-size: 7px; }
.mk-visual__footer { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-top: 13px; color: #58625e; font-size: 7px; }

.mk-source-groups { display: grid; gap: 7px; margin-top: 14px; }
.mk-source-group { padding: 8px; border: 1px solid #272e2e; border-radius: 10px; background: rgba(9, 12, 12, .68); }
.mk-source-group--recruitment { border-left: 2px solid rgba(244, 180, 80, .65); }
.mk-source-group--company { border-left: 2px solid rgba(59, 130, 246, .65); }
.mk-source-group--candidate { border-left: 2px solid rgba(244, 63, 94, .62); }
.mk-source-group--engineering { border-left: 2px solid rgba(16, 185, 129, .7); }
.mk-source-group__heading { display: flex; justify-content: space-between; gap: 8px; margin-bottom: 9px; color: #c2cbc6; font-size: 8px; font-weight: 750; }
.mk-source-group__heading > span:last-child { color: #68736e; font-size: 7px; }
.mk-source-group__tiles { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 5px; }
.mk-source-group--company .mk-source-group__tiles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.mk-source-tile { display: flex; min-width: 0; align-items: center; gap: 6px; padding: 6px; border: 1px solid rgba(53, 62, 60, .72); border-radius: 7px; background: rgba(18, 22, 22, .78); opacity: .35; transform: translateY(7px); transition: opacity .45s ease, transform .55s cubic-bezier(.22, 1, .36, 1), border-color .3s ease; }
.mk-roadmap-row.is-visible .mk-source-tile { opacity: 1; transform: translateY(0); }
.mk-source-tile:hover { border-color: rgba(16,185,129,.35); }
.mk-source-tile__mark { display: grid; width: 22px; height: 22px; flex: 0 0 22px; place-items: center; border: 1px solid #37413d; border-radius: 6px; background: #111716; color: #a7c8b8; font-family: var(--font-geist-mono), ui-monospace, monospace; font-size: 8px; font-weight: 800; }
.mk-source-tile__copy { display: grid; min-width: 0; gap: 2px; }
.mk-source-tile__copy strong { overflow: hidden; color: #d7ddda; font-size: 8px; font-weight: 650; text-overflow: ellipsis; white-space: nowrap; }
.mk-source-tile__copy small { overflow: hidden; color: #78817d; font-size: 7px; line-height: 1.35; text-overflow: ellipsis; }
.mk-source-tile__index { margin-left: auto; color: #56615c; font-size: 6px; }
.mk-collection-output { display: flex; flex-wrap: wrap; align-items: center; gap: 9px; padding: 11px 12px; border: 1px solid rgba(16,185,129,.24); border-radius: 8px; background: rgba(16,185,129,.06); color: #a9c9ba; font-size: 8px; font-weight: 700; }
.mk-collection-output__pulse { width: 7px; height: 7px; border-radius: 50%; background: #10b981; box-shadow: 0 0 10px rgba(16,185,129,.7); }
.mk-collection-output__count { margin-left: auto; color: #34d399; }
.mk-source-disclaimer { margin: 0; color: #707876; font-size: 10px; line-height: 1.55; }

.mk-dataset__table { margin-top: 12px; overflow-x: auto; }
.mk-dataset__row { display: grid; grid-template-columns: .75fr 1fr 1fr 1.1fr; gap: 8px; min-width: 270px; padding: 8px 5px; border-bottom: 1px solid rgba(255,255,255,.06); color: #adb7b2; font-size: 9px; }
.mk-dataset__row--head { color: #5f6e66; font-family: var(--font-geist-mono), monospace; font-size: 7px; letter-spacing: .1em; }
.mk-data-tag { color: #6ee7b7; }

.mk-clean { display: grid; grid-template-columns: 1fr 24px 1fr; align-items: center; gap: 8px; }
.mk-clean__column { display: grid; gap: 7px; min-width: 0; }
.mk-clean__column > i { overflow: hidden; padding: 7px; border: 1px solid rgba(244,63,94,.15); border-radius: 5px; background: rgba(244,63,94,.045); color: #a6a6a6; font-size: 8px; font-style: normal; text-overflow: ellipsis; white-space: nowrap; }
.mk-clean__column--clean > i { border-color: rgba(16,185,129,.18); background: rgba(16,185,129,.055); color: #c1d4ca; }
.mk-clean__column b { float: right; color: #34d399; font-family: var(--font-geist-mono), monospace; font-size: 7px; }
.mk-clean__arrow { color: #34d399; text-align: center; }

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

V2.1 PATH UPDATE
- The first route segment now begins at the top of the roadmap and remains emerald, so step 01 has a visible path lead-in.
- Desktop milestone icons alternate left/right around a wider center rail. The SVG path uses their measured positions to create a serpentine route.
- On mobile, the path remains compact with a subtle alternating offset.