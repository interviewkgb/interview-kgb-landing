/**
 * Illustrative dossier content used by the dossier preview.
 *
 * IMPORTANT: this is sample data only — it demonstrates the structure,
 * evidence classification and source attribution of an Interview KGB dossier
 * as rendered in rp-interviews-investigator. It is not real company research
 * and is explicitly labeled "SAMPLE · ILLUSTRATIVE" in the UI.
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
  findingTitle: string;
  findingSummary: string;
  grounding: Grounding;
  sources: DossierSource[];
}

export interface DossierSampleQuestion {
  rank: number;
  category: string;
  text: string;
  grounding: Grounding;
  reasoning: string;
  sources: DossierSource[];
}

export interface DossierBatchSource {
  sourceType: string;
  label: string;
  status: "completed" | "partial";
  recordsLabel: string;
}

export const DOSSIER_SAMPLE_META = {
  company: "Northstar Cloud Systems (Sample)",
  role: "Senior Backend & Distributed Systems Engineer",
  depth: "Deep",
  runId: "d646fc0f",
  version: 2,
  collectedCount: 18,
  summary:
    "Illustrative synthesis across job requirements, public engineering posts, team profile signals and archived candidate discussions. Hiring focus centers on multi-region event ingestion, idempotent payment/ledger workflows, Postgres partitioning trade-offs and production incident ownership rather than isolated puzzle algorithms.",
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
    recordsLabel: " JD ✓ Attached",
  },
  {
    sourceType: "interviewer",
    label: "Interviewer",
    status: "completed",
    recordsLabel: "Public tech talks",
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
    recordsLabel: "Blogs & Reddit threads",
  },
];

export const DOSSIER_MODULES: DossierModule[] = [
  {
    number: "01",
    title: "Company & Engineering Intelligence",
    description:
      "Products, engineering environment, technology choices and relevant technical context for the target company.",
    findingTitle: "Core Event Pipeline & Storage Architecture",
    findingSummary:
      "Public engineering articles describe a migration from synchronous REST webhooks to partitioned Kafka consumers backed by sharded PostgreSQL ledgers and Go microservices.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 1,
        label: "Engineering blog",
        domain: "eng.northstar.example",
        kind: "web_research · tech_stack",
        excerpt:
          "Sample excerpt: Moving high-throughput webhook delivery onto partitioned consumers reduced tail latency during regional failovers.",
      },
      {
        citeIndex: 2,
        label: "Job Description",
        domain: "job_description",
        kind: "job_description",
        excerpt:
          "Sample excerpt: Design and operate high-throughput Go and PostgreSQL services with strict idempotency guarantees.",
      },
    ],
  },
  {
    number: "02",
    title: "Interview Experience Research",
    description:
      "Documented interview experiences and questions shared by previous candidates, where available.",
    findingTitle: "Reported Loop Structure (4 Stages)",
    findingSummary:
      "Candidate discussions consistently describe a practical debugging/code-review round, a 60-minute distributed architecture deep-dive, and an incident postmortem discussion with the hiring manager.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 3,
        label: "Candidate loop thread",
        domain: "reddit.com",
        kind: "web_research · interview_report",
        excerpt:
          "Sample excerpt: Round 2 skipped abstract tree puzzles and focused on debugging a race condition in a worker queue.",
      },
      {
        citeIndex: 4,
        label: "Interview review archive",
        domain: "glassdoor.com",
        kind: "glassdoor · interviews",
        excerpt:
          "Sample excerpt: System design centered on exactly-once billing events and handling downstream backpressure.",
      },
    ],
  },
  {
    number: "03",
    title: "Role-Specific Expectations",
    description:
      "Required competencies, technical skills and potential evaluation areas extracted from the job description.",
    findingTitle: "Senior vs. Staff Signal Differentiation",
    findingSummary:
      "Role rubric emphasizes cross-service schema evolution, SLO ownership, and mentoring engineers through production rollouts rather than single-service feature delivery.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 2,
        label: "Job Description",
        domain: "job_description",
        kind: "job_description",
      },
      {
        citeIndex: 5,
        label: "Role posting",
        domain: "linkedin.com",
        kind: "linkedin",
      },
    ],
  },
  {
    number: "04",
    title: "Technical Preparation Brief",
    description:
      "Relevant technical topics, potential discussion areas and recommended preparation priorities.",
    findingTitle: "High-Leverage Study Priorities",
    findingSummary:
      "Prioritize outbox/idempotency patterns, Postgres lock contention & partitioning, Kafka consumer rebalance failure modes, and graceful degradation under third-party API outages.",
    grounding: "inferred",
    sources: [
      {
        citeIndex: 6,
        label: "Team profile stack signals",
        domain: "linkedin.com",
        kind: "linkedin_profiles",
        excerpt:
          "Sample excerpt: Multiple senior engineers on the target team highlight transactional outbox pipelines and OpenTelemetry tracing.",
      },
    ],
  },
  {
    number: "05",
    title: "Questions Worth Asking",
    description:
      "Thoughtful technical and strategic questions that demonstrate your understanding of the company's engineering challenges.",
    findingTitle: "Targeted Hiring Manager & Panel Prompts",
    findingSummary:
      "Ask how the team balances strict ledger consistency against multi-region write availability, and which observability bottlenecks remain after the recent consumer migration.",
    grounding: "general_knowledge",
    sources: [
      {
        citeIndex: 1,
        label: "Engineering blog",
        domain: "eng.northstar.example",
        kind: "web_research · tech_stack",
      },
    ],
  },
];

/** Mirrors QuestionCard items in rp-interviews-investigator/frontend/components/results/QuestionCard.tsx */
export const DOSSIER_SAMPLE_QUESTIONS: DossierSampleQuestion[] = [
  {
    rank: 1,
    category: "Distributed Systems · Architecture",
    text: "How would you design an idempotent event-ingestion and webhook delivery pipeline that tolerates duplicate upstream retries and downstream consumer lag?",
    grounding: "direct_evidence",
    reasoning:
      "Directly aligns with the platform team's documented consumer architecture [1], the job description's idempotency requirement [2], and multiple reported system-design prompts [4].",
    sources: [
      {
        citeIndex: 1,
        label: "Engineering blog",
        domain: "eng.northstar.example",
        kind: "web_research · tech_stack",
        excerpt:
          "Sample excerpt: Every state transition keys off deterministic idempotency tokens persisted alongside the ledger write.",
      },
      {
        citeIndex: 4,
        label: "Interview review archive",
        domain: "glassdoor.com",
        kind: "glassdoor · interviews",
        excerpt:
          "Sample excerpt: Expect deep follow-ups on retry storms, dead-letter queues, and poison-pill messages.",
      },
    ],
  },
  {
    rank: 2,
    category: "Practical Debugging · Concurrency",
    text: "Walk through diagnosing intermittent lock contention and tail-latency spikes in a high-write PostgreSQL service under concurrent worker retries.",
    grounding: "direct_evidence",
    reasoning:
      "Job specification calls out high-throughput PostgreSQL ownership [2], while candidate reports highlight a hands-on concurrency/debugging session in Round 2 [3].",
    sources: [
      {
        citeIndex: 2,
        label: "Job Description",
        domain: "job_description",
        kind: "job_description",
      },
      {
        citeIndex: 3,
        label: "Candidate loop thread",
        domain: "reddit.com",
        kind: "web_research · interview_report",
        excerpt:
          "Sample excerpt: They handed over a realistic service trace and asked how I would isolate row-lock contention.",
      },
    ],
  },
  {
    rank: 3,
    category: "Engineering Ownership · Incident Response",
    text: "Describe a production migration or incident where you had to trade off delivery speed against backward-compatible schema or API guarantees.",
    grounding: "inferred",
    reasoning:
      "Inferred from senior-level ownership criteria in the role rubric [2, 5] and team engineers citing zero-downtime ledger migrations across profiles [6].",
    sources: [
      {
        citeIndex: 5,
        label: "Role posting",
        domain: "linkedin.com",
        kind: "linkedin",
      },
      {
        citeIndex: 6,
        label: "Team profile stack signals",
        domain: "linkedin.com",
        kind: "linkedin_profiles",
      },
    ],
  },
];

export const DOSSIER_VERIFIED_SOURCES: DossierSource[] = [
  {
    citeIndex: 1,
    label: "Partitioned Event Delivery & Regional Failover Notes",
    domain: "eng.northstar.example",
    kind: "web_research · engineering_blog",
  },
  {
    citeIndex: 2,
    label: "Senior Backend & Distributed Systems Role Specification",
    domain: "job_description",
    kind: "job_description",
  },
  {
    citeIndex: 3,
    label: "Backend Loop Breakdown & Practical Debugging Thread",
    domain: "reddit.com",
    kind: "web_research · candidate_discussion",
  },
  {
    citeIndex: 4,
    label: "Senior Software Engineer Interview Reports Archive",
    domain: "glassdoor.com",
    kind: "glassdoor · interviews",
  },
  {
    citeIndex: 5,
    label: "Platform Infrastructure Hiring Posting & Team Scope",
    domain: "linkedin.com",
    kind: "linkedin",
  },
  {
    citeIndex: 6,
    label: " Aggregated Engineering Team Stack & Tenure Signals",
    domain: "linkedin.com",
    kind: "linkedin_profiles",
  },
];

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};
