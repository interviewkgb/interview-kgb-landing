"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { GridBackground } from "@/components/visual/grid-background";
import "./mini-kgb-investigation-roadmap.css";

type SourceTile = {
  number: string;
  title: string;
  detail: string;
  group: "recruitment" | "company" | "candidate" | "engineering";
  mark: string;
};

type RoadmapStep = {
  number: string;
  title: string;
  description: string;
  visual:
    | "sources"
    | "dataset"
    | "clean"
    | "taxonomy"
    | "embeddings"
    | "topics"
    | "ranking"
    | "ml"
    | "questions"
    | "evaluation";
};

const SOURCE_GROUPS: {
  key: SourceTile["group"];
  title: string;
  subtitle: string;
  sources: SourceTile[];
}[] = [
  {
    key: "recruitment",
    title: "Recruitment",
    subtitle: "Role definition and first-hand context",
    sources: [
      {
        number: "01",
        title: "Recruiter calls & notes",
        detail: "Technologies, stages and recruiter-provided context",
        group: "recruitment",
        mark: "REC",
      },
      {
        number: "02",
        title: "Job descriptions",
        detail: "Responsibilities, skills and seniority expectations",
        group: "recruitment",
        mark: "JD",
      },
    ],
  },
  {
    key: "company",
    title: "Company & people",
    subtitle: "The organization and people behind the role",
    sources: [
      {
        number: "03",
        title: "Company website",
        detail: "Products, services and business context",
        group: "company",
        mark: "WEB",
      },
      {
        number: "04",
        title: "LinkedIn company page",
        detail: "Public company and organizational signals",
        group: "company",
        mark: "in",
      },
      {
        number: "05",
        title: "Employee profiles",
        detail: "Relevant hiring managers and engineering teams",
        group: "company",
        mark: "PEP",
      },
      {
        number: "06",
        title: "Public social channels",
        detail: "YouTube, X, Facebook, Instagram and TikTok",
        group: "company",
        mark: "SOC",
      },
    ],
  },
  {
    key: "candidate",
    title: "Candidate experiences",
    subtitle: "What applicants have publicly reported",
    sources: [
      {
        number: "07",
        title: "Glassdoor",
        detail: "Company reviews and interview reports",
        group: "candidate",
        mark: "G",
      },
      {
        number: "08",
        title: "Indeed",
        detail: "Company reviews and candidate insights",
        group: "candidate",
        mark: "IN",
      },
      {
        number: "09",
        title: "Reddit",
        detail: "Company-specific discussions and interview experiences",
        group: "candidate",
        mark: "r/",
      },
    ],
  },
  {
    key: "engineering",
    title: "Engineering & technical signals",
    subtitle: "Public evidence of how the team builds software",
    sources: [
      {
        number: "10",
        title: "GitHub",
        detail: "Public repositories, contributions and projects",
        group: "engineering",
        mark: "GH",
      },
      {
        number: "11",
        title: "Engineering blogs",
        detail: "Architecture articles and technical publications",
        group: "engineering",
        mark: "ENG",
      },
      {
        number: "12",
        title: "HackerRank & LeetCode",
        detail: "Reported assessment formats and challenge patterns",
        group: "engineering",
        mark: "{ }",
      },
    ],
  },
];

const STEPS: RoadmapStep[] = [
  {
    number: "01",
    title: "Collect company intelligence",
    description:
      "Start with the role, then investigate the company, its people, engineering environment and previous candidate experiences. Gather signals from twelve research categories, where information is publicly available or provided by the candidate.",
    visual: "sources",
  },
  {
    number: "02",
    title: "Build a dataset",
    description:
      "Store the findings in a structured database. Capture the company, job title, seniority, interview stage, source, publication date and extracted technical topics so that different records can be compared.",
    visual: "dataset",
  },
  {
    number: "03",
    title: "Clean and normalize the data",
    description:
      "Remove duplicates, irrelevant records and outdated information. Standardize technology names and extract skills, engineering concepts, interview stages and reported questions.",
    visual: "clean",
  },
  {
    number: "04",
    title: "Create an interview taxonomy",
    description:
      "Classify findings into consistent categories such as System Design, Algorithms, Databases, Backend Engineering, Distributed Systems and Behavioral Questions.",
    visual: "taxonomy",
  },
  {
    number: "05",
    title: "Generate embeddings",
    description:
      "Convert job descriptions, historical interview questions and engineering publications into vector representations. Use semantic similarity to connect related ideas, even when different terminology is used.",
    visual: "embeddings",
  },
  {
    number: "06",
    title: "Identify likely interview topics",
    description:
      "Combine role requirements, candidate-reported interview history and public engineering signals to identify topic clusters and question categories relevant to the specific position.",
    visual: "topics",
  },
  {
    number: "07",
    title: "Build a ranking algorithm",
    description:
      "Prioritize topics using role similarity, seniority, source reliability, recency, frequency and independent supporting evidence. Start with a transparent weighted-scoring baseline.",
    visual: "ranking",
  },
  {
    number: "08",
    title: "Add machine learning",
    description:
      "When enough labeled historical interview data is available, train an XGBoost model to learn which signals are associated with topics appearing in interview loops. Validate it against held-out examples.",
    visual: "ml",
  },
  {
    number: "09",
    title: "Generate predicted questions",
    description:
      "Use an LLM to transform the highest-ranked topics into realistic, company-specific practice questions. Attach supporting evidence to every prediction.",
    visual: "questions",
  },
  {
    number: "10",
    title: "Evaluate and improve",
    description:
      "Compare predictions against actual interview questions. Measure Precision@5, Recall@10 and ranking quality. Use new interview reports to continuously improve the system.",
    visual: "evaluation",
  },
];

function MilestoneVisual({ visual }: { visual: RoadmapStep["visual"] }) {
  switch (visual) {
    case "sources":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">
              12 Research Categories · Public &amp; Candidate-Provided Signals
            </span>
          </div>
          <div className="mk-source-groups">
            {SOURCE_GROUPS.map((group) => (
              <div key={group.key} className="mk-source-group">
                <p className="mk-source-group__heading">{group.title}</p>
                <p className="mk-source-group__sub">{group.subtitle}</p>
                <div className="mk-source-grid">
                  {group.sources.map((src) => (
                    <div key={src.number} className="mk-source-tile">
                      <span className="mk-source-tile__mark" aria-hidden="true">
                        {src.mark}
                      </span>
                      <div>
                        <p className="mk-source-tile__index">
                          Source {src.number}
                        </p>
                        <p className="mk-source-tile__title">{src.title}</p>
                        <p className="mk-source-tile__detail">{src.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mk-collection-output">
            <span>Output: Raw Multi-Source Intelligence Stream</span>
            <span>12 / 12 Categories Indexed</span>
          </div>
        </div>
      );

    case "dataset":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Structured Record Schema</span>
          </div>
          <div className="mk-chip-grid">
            {[
              "company",
              "job_title",
              "seniority",
              "interview_stage",
              "source",
              "published_at",
              "extracted_topics[]",
            ].map((field) => (
              <span key={field} className="mk-chip mk-chip--emerald">
                {field}
              </span>
            ))}
          </div>
          <p className="mk-visual__footer">
            Comparable records across companies, teams, and interview stages
          </p>
        </div>
      );

    case "clean":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Normalization Pipeline</span>
          </div>
          <div className="mk-chip-grid">
            <span className="mk-chip">Deduplicate threads</span>
            <span className="mk-chip">Filter stale posts</span>
            <span className="mk-chip mk-chip--emerald">
              Standardize stack entities
            </span>
          </div>
          <p className="mk-visual__footer">
            Noise removed · canonical technologies &amp; stages extracted
          </p>
        </div>
      );

    case "taxonomy":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Interview Classification</span>
          </div>
          <div className="mk-chip-grid">
            {[
              "System Design",
              "Algorithms",
              "Databases",
              "Backend Engineering",
              "Distributed Systems",
              "Behavioral",
            ].map((cat) => (
              <span key={cat} className="mk-chip">
                {cat}
              </span>
            ))}
          </div>
          <p className="mk-visual__footer">
            Uniform taxonomy across every engineering discipline
          </p>
        </div>
      );

    case "embeddings":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Semantic Vector Space</span>
          </div>
          <div className="mk-bar-list">
            <div className="mk-bar-row">
              <span>Job Description ↔ Engineering Blog</span>
              <span className="font-mono text-[11px] text-emerald-400">
                Aligned
              </span>
              <div className="mk-bar-track">
                <div className="mk-bar-fill" style={{ width: "86%" }} />
              </div>
            </div>
            <div className="mk-bar-row">
              <span>Candidate Reports ↔ Team Stack</span>
              <span className="font-mono text-[11px] text-emerald-400">
                Aligned
              </span>
              <div className="mk-bar-track">
                <div className="mk-bar-fill" style={{ width: "78%" }} />
              </div>
            </div>
          </div>
          <p className="mk-visual__footer">
            Connects related concepts across differing terminology
          </p>
        </div>
      );

    case "topics":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Signal Convergence</span>
          </div>
          <div className="mk-chip-grid">
            <span className="mk-chip">Role Requirements</span>
            <span className="mk-chip">Interview History</span>
            <span className="mk-chip">Engineering Footprint</span>
            <span className="mk-chip mk-chip--emerald">
              → Candidate Topic Clusters
            </span>
          </div>
          <p className="mk-visual__footer">
            Role-specific technical clusters surfaced from cross-source overlap
          </p>
        </div>
      );

    case "ranking":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Weighted Scoring Baseline</span>
          </div>
          <div className="mk-chip-grid">
            {[
              "Role similarity",
              "Seniority",
              "Source reliability",
              "Recency",
              "Frequency",
              "Independent evidence",
            ].map((factor) => (
              <span key={factor} className="mk-chip mk-chip--emerald">
                {factor}
              </span>
            ))}
          </div>
          <p className="mk-visual__footer">
            Transparent multi-factor scoring before ML reranking
          </p>
        </div>
      );

    case "ml":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">XGBoost Loop Predictor</span>
          </div>
          <div className="mk-bar-list">
            <div className="mk-bar-row">
              <span>Labeled Loop Outcomes → Feature Weights</span>
              <span className="font-mono text-[11px] text-emerald-400">
                Held-out validated
              </span>
              <div className="mk-bar-track">
                <div className="mk-bar-fill" style={{ width: "82%" }} />
              </div>
            </div>
          </div>
          <p className="mk-visual__footer">
            Learns which signals correlate with real interview loops
          </p>
        </div>
      );

    case "questions":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Evidence-Backed Synthesis</span>
          </div>
          <div className="mk-chip-grid">
            <span className="mk-chip mk-chip--emerald">
              Top-Ranked Topics
            </span>
            <span className="mk-chip">+ Company Stack</span>
            <span className="mk-chip mk-chip--emerald">
              → Cited Practice Questions
            </span>
          </div>
          <p className="mk-visual__footer">
            Every generated question links back to its supporting sources
          </p>
        </div>
      );

    case "evaluation":
      return (
        <div className="mk-visual">
          <div className="mk-visual__header">
            <span className="mk-visual__label">Continuous Evaluation</span>
          </div>
          <div className="mk-chip-grid">
            <span className="mk-chip mk-chip--emerald">Precision@5</span>
            <span className="mk-chip mk-chip--emerald">Recall@10</span>
            <span className="mk-chip">Ranking Quality</span>
          </div>
          <p className="mk-visual__footer">
            Feedback loop refines ranking as new interview reports arrive
          </p>
        </div>
      );
  }
}

export function MiniKgbInvestigationRoadmap() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [visibleMap, setVisibleMap] = useState<Record<number, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [svgMetrics, setSvgMetrics] = useState<{
    width: number;
    height: number;
    path: string;
    totalLength: number;
  }>({ width: 0, height: 0, path: "", totalLength: 0 });

  // Reveal milestone cards via IntersectionObserver (with graceful fallback).
  useEffect(() => {
    const cards = Array.from(
      timelineRef.current?.querySelectorAll<HTMLElement>("[data-step-index]") ??
        []
    );
    if (cards.length === 0) return;

    if (typeof IntersectionObserver === "undefined") {
      const allVisible: Record<number, boolean> = {};
      cards.forEach((_, idx) => {
        allVisible[idx] = true;
      });
      setVisibleMap(allVisible);
      setActiveIndex(cards.length - 1);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const idx = Number(entry.target.getAttribute("data-step-index"));
          if (Number.isNaN(idx)) return;
          setVisibleMap((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
          setActiveIndex((prev) => Math.max(prev, idx));
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    cards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  // Measure spine path across milestone nodes for progressive emerald stroke.
  useEffect(() => {
    const computePath = () => {
      const container = timelineRef.current;
      if (!container) return;
      const containerRect = container.getBoundingClientRect();
      const points = nodeRefs.current
        .map((node) => {
          if (!node) return null;
          const rect = node.getBoundingClientRect();
          return {
            x: rect.left - containerRect.left + rect.width / 2,
            y: rect.top - containerRect.top + rect.height / 2,
          };
        })
        .filter((pt): pt is { x: number; y: number } => pt !== null);

      if (points.length < 2) return;

      const d = points
        .map((pt, i) => `${i === 0 ? "M" : "L"} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
        .join(" ");

      let totalLength = 0;
      for (let i = 1; i < points.length; i++) {
        const dx = points[i].x - points[i - 1].x;
        const dy = points[i].y - points[i - 1].y;
        totalLength += Math.hypot(dx, dy);
      }

      setSvgMetrics({
        width: containerRect.width,
        height: containerRect.height,
        path: d,
        totalLength,
      });
    };

    computePath();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", computePath);
      return () => window.removeEventListener("resize", computePath);
    }

    const ro = new ResizeObserver(computePath);
    if (timelineRef.current) ro.observe(timelineRef.current);
    return () => ro.disconnect();
  }, []);

  const progressRatio =
    STEPS.length > 1 ? Math.min(1, activeIndex / (STEPS.length - 1)) : 1;
  const dashOffset = svgMetrics.totalLength * (1 - progressRatio);

  return (
    <section id="how-it-works" className="mk-roadmap-section">
      <GridBackground tone="emerald" size={64} withSpotlight />

      <div className="mk-roadmap-shell">
        <div className="mk-roadmap-intro">
          <div className="mk-roadmap-eyebrow">
            <span aria-hidden="true" />
            <span>04 // How It Works · Automated Investigation</span>
          </div>

          <h2>
            You could do all this research yourself.{" "}
            <span>But who has the time?</span>
          </h2>

          <p>
            Every Interview KGB briefing runs a ten-stage intelligence
            pipeline—turning twelve research categories into ranked,
            evidence-backed interview questions.
          </p>

          <div className="mk-roadmap-stats">
            <div className="mk-roadmap-stat">
              <strong>12</strong>
              <span>Research Categories</span>
            </div>
            <div className="mk-roadmap-stat-divider" aria-hidden="true" />
            <div className="mk-roadmap-stat">
              <strong>10</strong>
              <span>Pipeline Stages</span>
            </div>
            <div className="mk-roadmap-stat-divider" aria-hidden="true" />
            <div className="mk-roadmap-stat">
              <strong>1</strong>
              <span>Structured Briefing</span>
            </div>
          </div>
        </div>

        <div ref={timelineRef} className="mk-roadmap-timeline">
          {svgMetrics.path && (
            <svg
              aria-hidden="true"
              className="mk-roadmap-svg"
              viewBox={`0 0 ${svgMetrics.width} ${svgMetrics.height}`}
              preserveAspectRatio="none"
            >
              <path d={svgMetrics.path} className="mk-roadmap-track" />
              <path
                d={svgMetrics.path}
                className="mk-roadmap-progress"
                strokeDasharray={svgMetrics.totalLength}
                strokeDashoffset={dashOffset}
              />
            </svg>
          )}

          {STEPS.map((step, index) => {
            const isFull = step.visual === "sources";
            const sideClass = isFull
              ? "mk-roadmap-item--full"
              : index % 2 === 1
                ? "mk-roadmap-item--left"
                : "mk-roadmap-item--right";
            const isActive = index <= activeIndex;

            return (
              <div
                key={step.number}
                className={`mk-roadmap-item ${sideClass} ${
                  isActive ? "is-active" : ""
                }`}
              >
                {!isFull && (
                  <div
                    ref={(el) => {
                      nodeRefs.current[index] = el;
                    }}
                    className="mk-roadmap-node"
                    aria-hidden="true"
                  >
                    {step.number}
                  </div>
                )}

                <article
                  data-step-index={index}
                  data-visible={visibleMap[index] ? "true" : "false"}
                  className="mk-roadmap-card"
                >
                  <div className="mk-roadmap-card__meta">
                    <span className="mk-roadmap-card__step">
                      Stage {step.number}
                    </span>
                    <span className="mk-roadmap-card__status">
                      {isActive ? "Active in Pipeline" : "Queued"}
                    </span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                  <MilestoneVisual visual={step.visual} />
                </article>

                {!isFull && <div className="mk-roadmap-spacer" aria-hidden="true" />}
              </div>
            );
          })}
        </div>

        <div className="mk-roadmap-finale">
          <div className="mk-roadmap-finale__signal">
            <span aria-hidden="true" />
            <span>Automated by Interview KGB</span>
          </div>
          <h3>
            You could run all ten stages yourself.{" "}
            <span>But who has the time?</span>
          </h3>
          <p>
            Interview KGB automates this entire investigation—delivering ranked
            questions, company context, and supporting evidence in one
            structured briefing.
          </p>
          <div className="mk-roadmap-finale__actions">
            <Link
              href="#early-access"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-black shadow-sm transition-colors hover:bg-neutral-200"
            >
              <span>Get Free Beta Access</span>
              <span aria-hidden="true">→</span>
            </Link>
            <Link
              href="#the-dossier"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/70 px-5 py-3.5 text-sm font-semibold text-neutral-200 transition-colors hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
            >
              Inspect Sample Dossier
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
