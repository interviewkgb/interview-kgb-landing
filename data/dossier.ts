/**
 * Illustrative dossier content used by the dossier preview.
 *
 * IMPORTANT: this is sample data only — it demonstrates the structure,
 * evidence classification, research-alignment tiers and source attribution of
 * an Interview KGB dossier. It is not real company research and is explicitly
 * labeled illustrative in the UI.
 */
export type Grounding = "direct_evidence" | "inferred" | "general_knowledge";

export interface DossierSource {
  citeIndex?: number;
  label: string;
  domain: string;
  kind: string;
  excerpt?: string;
}

export interface DossierModule {
  number: string;
  title: string;
  description: string;
  grounding: Grounding;
  sources: DossierSource[];
}

export interface DossierSampleQuestion {
  rank: number;
  title: string;
  priorityBadge: string;
  alignmentLabel: string;
  text: string;
  grounding: Grounding;
  evidenceSummary?: string;
  sources: DossierSource[];
}

export const DOSSIER_SAMPLE_META = {
  company: "Illustrative Enterprise AI Team (Sample)",
  role: "Senior ML / GenAI Engineer",
  summary:
    "Illustrative sample briefing consolidating reported candidate interview stages, public hiring team profiles, engineering repositories and role requirements into one structured dossier.",
};

export const DOSSIER_MODULES: DossierModule[] = [
  {
    number: "01",
    title: "Interview Experience Intelligence",
    description:
      "Reported interview stages, questions and recurring topics.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 1,
        label: "Candidate loop discussion",
        domain: "reddit.com",
        kind: "Candidate report",
        excerpt:
          "Sample excerpt: Interviewers focused on production retrieval architectures and system trade-offs rather than generic puzzles.",
      },
      {
        citeIndex: 2,
        label: "Interview review archive",
        domain: "glassdoor.com",
        kind: "Candidate report",
      },
    ],
  },
  {
    number: "02",
    title: "Hiring Team Research",
    description:
      "Public professional profiles, engineering leadership and team signals.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 3,
        label: "Team & leadership profiles",
        domain: "linkedin.com",
        kind: "Team signal",
        excerpt:
          "Sample excerpt: Senior engineers on the target team highlight retrieval-augmented generation and cloud ML deployment.",
      },
    ],
  },
  {
    number: "03",
    title: "Engineering Footprint",
    description:
      "Repositories, technology choices, architecture discussions and technical publications.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "Public repository",
      },
      {
        citeIndex: 5,
        label: "Technical publications",
        domain: "engineering.example",
        kind: "Engineering publication",
      },
    ],
  },
  {
    number: "04",
    title: "Ranked Interview Questions",
    description:
      "Potential questions prioritized according to their alignment with the available research evidence.",
    grounding: "inferred",
    sources: [
      {
        citeIndex: 6,
        label: "Job Description",
        domain: "Role specification",
        kind: "Job description",
      },
    ],
  },
  {
    number: "05",
    title: "Source-Linked Evidence",
    description:
      "Supporting references that let you investigate where each finding came from.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 1,
        label: "Candidate loop discussion",
        domain: "reddit.com",
        kind: "Candidate report",
      },
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "Public repository",
      },
    ],
  },
];

export const DOSSIER_SAMPLE_QUESTIONS: DossierSampleQuestion[] = [
  {
    rank: 1,
    title: "Agentic RAG Systems",
    priorityBadge: "HIGH PRIORITY",
    alignmentLabel: "Strong Evidence Alignment",
    text: "Describe how you would design a production-grade agentic search pipeline for unstructured financial documents, including retrieval, embedding and LLM orchestration.",
    grounding: "direct_evidence",
    evidenceSummary:
      "Relevant engineering publications, team repositories and candidate-reported interview topics.",
    sources: [
      {
        citeIndex: 5,
        label: "Technical publications",
        domain: "engineering.example",
        kind: "Engineering publication",
        excerpt:
          "Sample excerpt: Production agentic search pipelines combining hybrid retrieval, embedding infrastructure and LLM orchestration.",
      },
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "Public repository",
      },
      {
        citeIndex: 1,
        label: "Candidate loop discussion",
        domain: "reddit.com",
        kind: "Candidate report",
      },
    ],
  },
  {
    rank: 2,
    title: "Embedding Infrastructure",
    priorityBadge: "HIGH PRIORITY",
    alignmentLabel: "Strong Evidence Alignment",
    text: "How would you build and scale embedding infrastructure to support retrieval over large datasets?",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "Public repository",
      },
      {
        citeIndex: 6,
        label: "Job Description",
        domain: "Role specification",
        kind: "Job description",
      },
    ],
  },
  {
    rank: 3,
    title: "Cloud Deployment & MLOps",
    priorityBadge: "PRIORITY TOPIC",
    alignmentLabel: "Role & Team Signal",
    text: "How would you deploy and maintain production-grade generative AI systems across cloud infrastructure?",
    grounding: "inferred",
    sources: [
      {
        citeIndex: 6,
        label: "Job Description",
        domain: "Role specification",
        kind: "Job description",
      },
      {
        citeIndex: 3,
        label: "Team & leadership profiles",
        domain: "linkedin.com",
        kind: "Team signal",
      },
    ],
  },
];

export const DOSSIER_VERIFIED_SOURCES: DossierSource[] = [
  {
    citeIndex: 1,
    label: "Candidate-Reported Interview Loop Thread",
    domain: "reddit.com",
    kind: "Candidate report",
  },
  {
    citeIndex: 2,
    label: "Candidate Interview Reviews Archive",
    domain: "glassdoor.com",
    kind: "Candidate report",
  },
  {
    citeIndex: 3,
    label: "Hiring Team & Engineering Leadership Profiles",
    domain: "linkedin.com",
    kind: "Team signal",
  },
  {
    citeIndex: 4,
    label: "Public Engineering Repositories & Stack Signals",
    domain: "github.com",
    kind: "Public repository",
  },
  {
    citeIndex: 5,
    label: "Engineering Architecture & Technical Publications",
    domain: "engineering.example",
    kind: "Engineering publication",
  },
  {
    citeIndex: 6,
    label: "Target Role Specification & Requirements",
    domain: "Role specification",
    kind: "Job description",
  },
];

export const DOSSIER_SCORE_DISCLOSURE =
  "Illustrative sample briefing. Priority rankings reflect alignment with publicly available research signals—not a guaranteed prediction of exact interview questions.";

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};
