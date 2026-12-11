/**
 * Illustrative dossier content used by the dossier preview.
 *
 * IMPORTANT: this is sample data only — it demonstrates the structure,
 * evidence classification, research-alignment scores and source attribution of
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
  matchScore: string;
  alignmentLabel: string;
  text: string;
  grounding: Grounding;
  evidenceSummary?: string;
  sources: DossierSource[];
}

export interface DossierBatchSource {
  sourceType: string;
  label: string;
  status: "completed" | "partial";
  recordsLabel: string;
}

export const DOSSIER_SAMPLE_META = {
  company: "Illustrative Enterprise AI Team (Sample)",
  role: "Senior ML / GenAI Engineer",
  depth: "Deep",
  runId: "d646fc0f",
  version: 2,
  collectedCount: 18,
  summary:
    "Illustrative sample briefing consolidating reported candidate interview stages, public hiring team profiles, engineering repositories and role requirements into one structured dossier.",
};

/** Mirrors SOURCES from rp-interviews-investigator/frontend/components/cockpit/BatchCards.tsx */
export const DOSSIER_BATCH_SOURCES: DossierBatchSource[] = [
  {
    sourceType: "linkedin",
    label: "LinkedIn",
    status: "completed",
    recordsLabel: "Role & org context",
  },
  {
    sourceType: "glassdoor",
    label: "Glassdoor",
    status: "completed",
    recordsLabel: "Candidate loop reports",
  },
  {
    sourceType: "job_description",
    label: "Job Description",
    status: "completed",
    recordsLabel: "JD ✓ Attached",
  },
  {
    sourceType: "interviewer",
    label: "Interviewer",
    status: "completed",
    recordsLabel: "Public talks & posts",
  },
  {
    sourceType: "linkedin_profiles",
    label: "LinkedIn Profiles",
    status: "completed",
    recordsLabel: "Team stack signals",
  },
  {
    sourceType: "web_research",
    label: "Deep Web Search",
    status: "completed",
    recordsLabel: "Repos & Reddit threads",
  },
];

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
        kind: "web_research · interview_report",
        excerpt:
          "Sample excerpt: Interviewers focused on production retrieval architectures and system trade-offs rather than generic puzzles.",
      },
      {
        citeIndex: 2,
        label: "Interview review archive",
        domain: "glassdoor.com",
        kind: "glassdoor · interviews",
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
        kind: "linkedin_profiles",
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
        kind: "web_research · repositories",
      },
      {
        citeIndex: 5,
        label: "Technical publications",
        domain: "engineering.example",
        kind: "web_research · tech_stack",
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
        domain: "job_description",
        kind: "job_description",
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
        kind: "web_research · interview_report",
      },
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "web_research · repositories",
      },
    ],
  },
];

/** Mirrors QuestionCard items in rp-interviews-investigator/frontend/components/results/QuestionCard.tsx */
export const DOSSIER_SAMPLE_QUESTIONS: DossierSampleQuestion[] = [
  {
    rank: 1,
    title: "Agentic RAG Systems",
    matchScore: "94% MATCH",
    alignmentLabel: "Research alignment: Strong",
    text: "Describe how you would design a production-grade agentic search pipeline for unstructured financial documents, including retrieval, embedding and LLM orchestration.",
    grounding: "direct_evidence",
    evidenceSummary:
      "Relevant engineering publications, team repositories and candidate-reported interview topics.",
    sources: [
      {
        citeIndex: 5,
        label: "Technical publications",
        domain: "engineering.example",
        kind: "web_research · tech_stack",
        excerpt:
          "Sample excerpt: Production agentic search pipelines combining hybrid retrieval, embedding infrastructure and LLM orchestration.",
      },
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "web_research · repositories",
      },
      {
        citeIndex: 1,
        label: "Candidate loop discussion",
        domain: "reddit.com",
        kind: "web_research · interview_report",
      },
    ],
  },
  {
    rank: 2,
    title: "Embedding Infrastructure",
    matchScore: "91% MATCH",
    alignmentLabel: "Research alignment: Strong",
    text: "How would you build and scale embedding infrastructure to support retrieval over large datasets?",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 4,
        label: "Engineering repositories",
        domain: "github.com",
        kind: "web_research · repositories",
      },
      {
        citeIndex: 6,
        label: "Job Description",
        domain: "job_description",
        kind: "job_description",
      },
    ],
  },
  {
    rank: 3,
    title: "Cloud Deployment & MLOps",
    matchScore: "88% MATCH",
    alignmentLabel: "Research alignment: Strong",
    text: "How would you deploy and maintain production-grade generative AI systems across cloud infrastructure?",
    grounding: "inferred",
    sources: [
      {
        citeIndex: 6,
        label: "Job Description",
        domain: "job_description",
        kind: "job_description",
      },
      {
        citeIndex: 3,
        label: "Team & leadership profiles",
        domain: "linkedin.com",
        kind: "linkedin_profiles",
      },
    ],
  },
];

export const DOSSIER_VERIFIED_SOURCES: DossierSource[] = [
  {
    citeIndex: 1,
    label: "Candidate-Reported Interview Loop Thread",
    domain: "reddit.com",
    kind: "web_research · interview_report",
  },
  {
    citeIndex: 2,
    label: "Candidate Interview Reviews Archive",
    domain: "glassdoor.com",
    kind: "glassdoor · interviews",
  },
  {
    citeIndex: 3,
    label: "Hiring Team & Engineering Leadership Profiles",
    domain: "linkedin.com",
    kind: "linkedin_profiles",
  },
  {
    citeIndex: 4,
    label: "Public Engineering Repositories & Stack Signals",
    domain: "github.com",
    kind: "web_research · repositories",
  },
  {
    citeIndex: 5,
    label: "Engineering Architecture & Technical Publications",
    domain: "engineering.example",
    kind: "web_research · tech_stack",
  },
  {
    citeIndex: 6,
    label: "Target Role Specification & Requirements",
    domain: "job_description",
    kind: "job_description",
  },
];

export const DOSSIER_SCORE_DISCLOSURE =
  "Illustrative sample scores. Match percentages represent example research-alignment scores, not independently validated probabilities of a question being asked.";

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};
