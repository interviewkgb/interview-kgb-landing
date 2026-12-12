import type {
  DossierDataset,
  DossierSource,
} from "./dossier";

export interface ResearchFinding {
  id: string;
  number: string;
  category: string;
  title: string;
  shortLabel: string;
  secondaryLabel?: string;
  summary: string;
  sourceUrl: string;
  sourceLabel: string;
  grounding: "direct_evidence" | "inferred";
  color: "neutral" | "critical";
  /** SVG x-coordinate (out of 1200) of the QRS apex */
  apexX: number;
  /** SVG y-coordinate (out of 276) of the QRS apex — natural varied heartbeat heights so labels never overlap */
  apexY: number;
  /** SVG x-coordinate past the QRS apex where the label becomes visible */
  revealAtX: number;
  /** Monotonic timeline timestamp (ms) when the waveform reaches revealAtX */
  revealAtMs: number;
}

const SRC_WEBSITE: DossierSource = {
  citeIndex: 1,
  label: "Zephyr Cloud — Official Website",
  shortLabel: "zephyr-cloud.io",
  domain: "zephyr-cloud.io",
  kind: "Official company source",
  url: "https://zephyr-cloud.io/",
  excerpt:
    "The team behind Module Federation — independent live preview URLs for every build, controlled production releases, multi-cloud edge deployment, and release guardrails for coding agents.",
  verificationStatus: "verified",
};

const SRC_DOCS: DossierSource = {
  citeIndex: 2,
  label: "Zephyr Cloud — Official Documentation",
  shortLabel: "docs.zephyr-cloud.io",
  domain: "docs.zephyr-cloud.io",
  kind: "Product documentation",
  url: "https://docs.zephyr-cloud.io/",
  excerpt:
    "Bundler plugins and integrations across Rspack, Webpack, Vite, Rsbuild, and Nx monorepos with immutable build versions, asset fingerprinting, and incremental uploads.",
  verificationStatus: "verified",
};

const SRC_GH_ORG: DossierSource = {
  citeIndex: 3,
  label: "ZephyrCloudIO — GitHub Organization",
  shortLabel: "github.com/ZephyrCloudIO",
  domain: "github.com/ZephyrCloudIO",
  kind: "Public repositories",
  url: "https://github.com/ZephyrCloudIO",
  verificationStatus: "verified",
};

const SRC_CHALLENGE: DossierSource = {
  citeIndex: 4,
  label: "Zephyr Interview Challenge (ryok90/zephyr-interview)",
  shortLabel: "ryok90/zephyr-interview",
  domain: "github.com/ryok90",
  kind: "Public challenge repo",
  url: "https://github.com/ryok90/zephyr-interview",
  excerpt:
    "Public repository README outlines practical debugging tasks covering bundling configuration, styling configuration, federated applications, and testing.",
  verificationStatus: "verified",
};

const SRC_RODRIGO: DossierSource = {
  citeIndex: 5,
  label: "Rodrigo Yokota — Public GitHub Profile",
  shortLabel: "github.com/ryok90",
  domain: "github.com/ryok90",
  kind: "Team engineering profile",
  url: "https://github.com/ryok90",
  excerpt:
    "Public GitHub profile identifies role as Platform Engineer at Zephyr Cloud and highlights TypeScript, Node.js, React, Rspack, Webpack, Vite, Nx, and AWS.",
  verificationStatus: "verified",
};

const SRC_NESTOR: DossierSource = {
  citeIndex: 6,
  label: "Néstor López — Public LinkedIn Profile",
  shortLabel: "linkedin.com/in/nstlopez",
  domain: "linkedin.com/in/nstlopez",
  kind: "Team professional profile",
  url: "https://www.linkedin.com/in/nstlopez/",
  excerpt:
    "Platform Engineer at Zephyr Cloud with public experience across per-PR API environments with automated E2E validation, a two-month Heroku to AWS ECS Fargate migration with observability from scratch, and agentic platform orchestration across Cloudflare and AWS.",
  verificationStatus: "verified",
};

const SRC_GLASSDOOR_MAIN: DossierSource = {
  citeIndex: 7,
  label: "Glassdoor — Zephyr Interviews (Unverified Match · Excluded)",
  shortLabel: "glassdoor.com (Zephyr)",
  domain: "glassdoor.com",
  kind: "Excluded · Unverified company match",
  url: "https://www.glassdoor.com/Interview/Zephyr-Interview-Questions-E296695.htm",
  verificationStatus: "unverified_excluded",
};

const SRC_GLASSDOOR_CA: DossierSource = {
  citeIndex: 8,
  label: "Glassdoor — Zephyr (CA) Interviews (Unverified Match · Excluded)",
  shortLabel: "glassdoor.com (Zephyr CA)",
  domain: "glassdoor.com",
  kind: "Excluded · Unverified company match",
  url: "https://www.glassdoor.com/Interview/Zephyr-CA-Interview-Questions-E1551802.htm",
  verificationStatus: "unverified_excluded",
};

/**
 * Six meaningful Zephyr Cloud research findings mapped 1-to-1 to the six
 * major heartbeats in the ECG monitor. Heartbeat 02 is the critical red
 * public interview challenge discovery.
 */
export const ZEPHYR_RESEARCH_FINDINGS: ResearchFinding[] = [
  {
    id: "deployment-architecture",
    number: "01",
    category: "Integration Testing",
    title: "Found their #1 headache: Module Federation breaking live",
    shortLabel: "Found their #1 headache: Module Federation breaking live",
    summary:
      "Zephyr's engineering article describes how a remote application can pass its individual build checks yet still fail when composed with a particular host and set of remotes. This exposes an important integration-testing challenge.",
    sourceUrl: SRC_WEBSITE.url!,
    sourceLabel: SRC_WEBSITE.domain,
    grounding: "direct_evidence",
    color: "neutral",
    apexX: 120,
    apexY: 126,
    revealAtX: 142,
    revealAtMs: 2000,
  },
  {
    id: "public-interview-challenge",
    number: "02",
    category: "Interview Intelligence",
    title: "EXACT INTERVIEW CHALLENGE FOUND ON GITHUB!",
    shortLabel: "EXACT INTERVIEW CHALLENGE FOUND ON GITHUB!",
    summary:
      "A public repository associated with a Zephyr Cloud Platform Engineer is explicitly titled Zephyr Interview Challenge. Its README documents practical challenges involving bundling, styling configuration, federated applications and testing.",
    sourceUrl: SRC_CHALLENGE.url!,
    sourceLabel: "ryok90/zephyr-interview",
    grounding: "direct_evidence",
    color: "critical",
    apexX: 320,
    apexY: 66,
    revealAtX: 348,
    revealAtMs: 5000,
  },
  {
    id: "module-federation",
    number: "03",
    category: "Engineering Team Intelligence",
    title: "Found their devs' real stack: Rspack, Vite, Nx & AWS",
    shortLabel: "Found their devs' real stack: Rspack, Vite, Nx & AWS",
    summary:
      "Public engineering profiles reveal practical experience across TypeScript, Node.js, React, Rspack, Webpack, Vite, Rsbuild, Nx and AWS. These signals help candidates prioritize the tools and ecosystem relevant to the engineering team.",
    sourceUrl: SRC_RODRIGO.url!,
    sourceLabel: SRC_RODRIGO.domain,
    grounding: "direct_evidence",
    color: "neutral",
    apexX: 515,
    apexY: 178,
    revealAtX: 537,
    revealAtMs: 8500,
  },
  {
    id: "bundler-ecosystem",
    number: "04",
    category: "Source Verification",
    title: 'Caught 2 fake "Zephyr" Glassdoor pages — blocked them!',
    shortLabel: 'Caught 2 fake "Zephyr" Glassdoor pages — blocked them!',
    summary:
      "Two public Glassdoor listings named Zephyr belong to unrelated companies and roles, so Interview KGB flags and excludes them rather than polluting question ranking.",
    sourceUrl: SRC_GLASSDOOR_MAIN.url!,
    sourceLabel: SRC_GLASSDOOR_MAIN.domain,
    grounding: "direct_evidence",
    color: "neutral",
    apexX: 705,
    apexY: 124,
    revealAtX: 728,
    revealAtMs: 12000,
  },
  {
    id: "release-management",
    number: "05",
    category: "Infrastructure Engineering",
    title: "They're moving off Heroku → ECS Fargate from scratch",
    shortLabel: "They're moving off Heroku → ECS Fargate from scratch",
    summary:
      "Néstor López's public professional profile describes migrating Zephyr Cloud services from Heroku to AWS ECS Fargate in two months, delivering the production cutover and building observability from scratch.",
    sourceUrl: SRC_NESTOR.url!,
    sourceLabel: SRC_NESTOR.domain,
    grounding: "direct_evidence",
    color: "neutral",
    apexX: 895,
    apexY: 74,
    revealAtX: 922,
    revealAtMs: 15500,
  },
  {
    id: "agentic-engineering",
    number: "06",
    category: "Agentic Platform Engineering",
    title: "Their big bet: AI coding agents on AWS & Cloudflare",
    shortLabel: "Their big bet: AI coding agents on AWS & Cloudflare",
    summary:
      "Néstor López's public profile describes leading agentic platform architecture involving orchestration, guardrails and attribution across Cloudflare and AWS runtimes.",
    sourceUrl: SRC_NESTOR.url!,
    sourceLabel: SRC_NESTOR.domain,
    grounding: "direct_evidence",
    color: "neutral",
    apexX: 1085,
    apexY: 176,
    revealAtX: 1106,
    revealAtMs: 19000,
  },
];

export const ZEPHYR_DOSSIER_DATASET: DossierDataset = {
  meta: {
    company: "Zephyr Cloud",
    websiteUrl: "https://zephyr-cloud.io/",
    websiteDomain: "zephyr-cloud.io",
    role: "Platform Engineer",
    roleNote: "Illustrative demo role · No job description attached",
    jdStatusLabel: "JD: Not supplied (Public signals demo)",
    summary:
      "Public engineering signals around Zephyr Cloud center on Module Federation runtime integration—where individual remote build checks can pass while host composition still fails—alongside team experience across Rspack, Vite, Nx, TypeScript, per-PR API environments with automated E2E validation, a two-month Heroku → AWS ECS Fargate migration with observability built from scratch, and agentic platform orchestration across AWS and Cloudflare.",
  },
  challengeDiscovery: {
    badgeLabel: "PUBLIC INTERVIEW CHALLENGE FOUND",
    summary:
      "A publicly available coding challenge associated with a Platform Engineer at Zephyr Cloud was discovered during the investigation.",
    repoName: "ryok90/zephyr-interview",
    repoUrl: "https://github.com/ryok90/zephyr-interview",
    ownerName: "Rodrigo Yokota",
    ownerRole: "Platform Engineer · Zephyr Cloud (public GitHub profile)",
    ownerUrl: "https://github.com/ryok90",
    challengeAreas: [
      "Bundling process debugging",
      "Styling configuration",
      "Federated applications",
      "Testing",
    ],
    qualification:
      "Important qualification: Verifies a public repository titled Zephyr Interview Challenge owned by an engineer whose public profile identifies him as a Platform Engineer at Zephyr Cloud. It does not establish that every candidate receives this exact assessment or that Rodrigo is the interviewer.",
  },
  glassdoorNotice: {
    statusLabel:
      "Glassdoor results found · Company match unverified · Excluded from ranking",
    explanation:
      "Search results for companies named Zephyr contain interview records for unrelated roles and locations (e.g., Singapore, London, Virginia, India). Because a connection to Zephyr Cloud could not be established, these records are excluded from the ranked questions.",
    links: [
      {
        citeIndex: 7,
        label: "Glassdoor — Zephyr",
        url: "https://www.glassdoor.com/Interview/Zephyr-Interview-Questions-E296695.htm",
      },
      {
        citeIndex: 8,
        label: "Glassdoor — Zephyr (CA)",
        url: "https://www.glassdoor.com/Interview/Zephyr-CA-Interview-Questions-E1551802.htm",
      },
    ],
  },
  modules: [
    {
      number: "01",
      category: "Integration Testing",
      title: "Build checks can pass while integration still fails.",
      prepValue: "GOLD FOR SYSTEM DESIGN & INTEGRATION TESTING",
      description:
        "Zephyr's engineering article describes how a remote application can pass its individual build checks yet still fail when composed with a particular host and set of remotes. This exposes an important integration-testing challenge.",
      grounding: "direct_evidence",
      emphasis: "neutral",
      sources: [SRC_WEBSITE, SRC_DOCS],
    },
    {
      number: "02",
      category: "Interview Intelligence",
      title: "PUBLIC INTERVIEW CHALLENGE FOUND",
      prepValue: "GOLD FOR PRACTICAL CODING & DEBUGGING",
      description:
        "A public repository associated with a Zephyr Cloud Platform Engineer is explicitly titled Zephyr Interview Challenge. Its README documents practical challenges involving bundling, styling configuration, federated applications and testing.",
      grounding: "direct_evidence",
      emphasis: "critical",
      sources: [SRC_CHALLENGE, SRC_RODRIGO],
    },
    {
      number: "03",
      category: "Engineering Team Intelligence",
      title: "Rspack, Vite, Nx, TypeScript and AWS appear in team profiles.",
      prepValue: "GOLD FOR PLATFORM ENGINEERING",
      description:
        "Public engineering profiles reveal practical experience across TypeScript, Node.js, React, Rspack, Webpack, Vite, Rsbuild, Nx and AWS. These signals help candidates prioritize the tools and ecosystem relevant to the engineering team.",
      grounding: "direct_evidence",
      emphasis: "neutral",
      sources: [SRC_RODRIGO, SRC_NESTOR, SRC_GH_ORG],
    },
    {
      number: "04",
      category: "Engineering Practices",
      title: "Per-PR environments with automated E2E validation.",
      prepValue: "GOLD FOR CI/CD & TEST ARCHITECTURE",
      description:
        "Néstor López's public professional profile describes building per-PR API environments with automated end-to-end validation to shorten feedback loops and improve release confidence.",
      grounding: "direct_evidence",
      emphasis: "neutral",
      sources: [SRC_NESTOR, SRC_DOCS],
    },
    {
      number: "05",
      category: "Infrastructure Engineering",
      title: "Heroku → AWS ECS Fargate migration. Observability from scratch.",
      prepValue: "GOLD FOR CLOUD INFRASTRUCTURE & RELIABILITY",
      description:
        "Néstor López's public professional profile describes migrating Zephyr Cloud services from Heroku to AWS ECS Fargate in two months, delivering the production cutover and building observability from scratch.",
      grounding: "direct_evidence",
      emphasis: "neutral",
      sources: [SRC_NESTOR, SRC_RODRIGO],
    },
    {
      number: "06",
      category: "Agentic Platform Engineering",
      title:
        "Agent orchestration, guardrails and attribution across AWS and Cloudflare.",
      prepValue: "GOLD FOR AI PLATFORM ARCHITECTURE",
      description:
        "Néstor López's public profile describes leading agentic platform architecture involving orchestration, guardrails and attribution across Cloudflare and AWS runtimes.",
      grounding: "direct_evidence",
      emphasis: "neutral",
      sources: [SRC_NESTOR, SRC_WEBSITE],
    },
  ],
  questions: [
    {
      rank: 1,
      title: "Module Federation & Runtime Integration Failures",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred · Challenge & integration signal",
      text: "A federated remote passes all of its individual build checks locally and in CI, yet fails when composed with a specific host and sibling remotes. How would you isolate whether the problem comes from bundler output, shared dependency versions, or runtime loading?",
      grounding: "inferred",
      evidenceSummary:
        "Combines Zephyr's engineering article on build checks passing while integration fails with the public interview challenge's bundling and federated application debugging scope.",
      sources: [SRC_CHALLENGE, SRC_WEBSITE, SRC_DOCS],
    },
    {
      rank: 2,
      title: "Styling Configuration Across Federated Apps",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred · Challenge scope",
      text: "How would you prevent styling conflicts and maintain consistent rendering when independently developed frontend applications are composed at runtime?",
      grounding: "inferred",
      evidenceSummary:
        "Styling configuration is explicitly included in the public challenge README scope.",
      sources: [SRC_CHALLENGE],
    },
    {
      rank: 3,
      title: "Testing Federated Applications",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred · Challenge scope",
      text: "How would you test a host application and its remote modules together, ensuring that contract or integration failures are caught before release?",
      grounding: "inferred",
      evidenceSummary:
        "The public challenge README explicitly includes testing across federated applications, reinforcing the runtime integration challenge.",
      sources: [SRC_CHALLENGE, SRC_WEBSITE],
    },
    {
      rank: 4,
      title: "Heroku → AWS ECS Fargate Migration & Observability",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred · Team infrastructure signal",
      text: "How would you plan and execute a production cutover from Heroku to AWS ECS Fargate within two months while designing production observability (logs, metrics, traces, alerting) from scratch?",
      grounding: "inferred",
      evidenceSummary:
        "Néstor López's public professional profile describes migrating Zephyr Cloud services from Heroku to AWS ECS Fargate in two months and building observability from scratch.",
      sources: [SRC_NESTOR, SRC_RODRIGO],
    },
    {
      rank: 5,
      title: "Agent Orchestration, Guardrails & Attribution",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Inferred · AI platform signal",
      text: "How would you architect agent orchestration across AWS and Cloudflare runtimes with permission guardrails, execution attribution, and human approval boundaries before changes reach production?",
      grounding: "inferred",
      evidenceSummary:
        "Néstor López's public profile describes leading agentic platform architecture involving orchestration, guardrails and attribution across Cloudflare and AWS runtimes.",
      sources: [SRC_NESTOR, SRC_WEBSITE],
    },
    {
      rank: 6,
      title: "Per-PR Ephemeral API Environments & E2E Validation",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Inferred · CI/CD practice signal",
      text: "How would you build ephemeral per-PR API environments paired with automated end-to-end validation so teams shorten developer feedback loops without exploding cloud cost or test flakiness?",
      grounding: "inferred",
      evidenceSummary:
        "Néstor López's public professional profile describes building per-PR API environments with automated end-to-end validation to shorten feedback loops and improve release confidence.",
      sources: [SRC_NESTOR, SRC_DOCS],
    },
    {
      rank: 7,
      title: "Shared Dependencies & Runtime Integration",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Inferred · Challenge & docs",
      text: "How does Module Federation negotiate shared dependency versions (such as React singletons) at runtime, and how do you handle version skew across independently deployed remotes?",
      grounding: "inferred",
      evidenceSummary:
        "Core intersection of Zephyr's Module Federation architecture and the public challenge's federated runtime scope.",
      sources: [SRC_DOCS, SRC_CHALLENGE, SRC_NESTOR],
    },
    {
      rank: 8,
      title: "Nx & Monorepo Bundler Tooling",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Inferred · Team stack signal",
      text: "When supporting Nx workspaces across Vite, Rspack, Rsbuild, and Webpack, how do you normalize build artifacts, TypeScript boundaries, and dependency graphs across bundlers?",
      grounding: "inferred",
      evidenceSummary:
        "Public engineering profiles highlight practical experience across TypeScript, Node.js, React, Rspack, Webpack, Vite, Rsbuild, Nx, and AWS.",
      sources: [SRC_RODRIGO, SRC_NESTOR, SRC_DOCS],
    },
    {
      rank: 9,
      title: "Multi-Cloud Runtime Architecture (AWS & Cloudflare)",
      priorityBadge: "SUPPORTING TOPIC",
      alignmentLabel: "Inferred · Multi-cloud signal",
      text: "What architectural trade-offs arise when coordinating workloads and federated frontend delivery across AWS and Cloudflare runtimes?",
      grounding: "inferred",
      evidenceSummary:
        "Public engineering profiles and official documentation reference runtimes and infrastructure spanning both AWS and Cloudflare.",
      sources: [SRC_NESTOR, SRC_RODRIGO, SRC_WEBSITE],
    },
    {
      rank: 10,
      title: "Contract Verification & Rollback Strategy for Remotes",
      priorityBadge: "SUPPORTING TOPIC",
      alignmentLabel: "Inferred · Integration signal",
      text: "How would you design automated compatibility checks and fast rollback boundaries so a broken remote composition can be isolated and reverted without redeploying the entire host fleet?",
      grounding: "inferred",
      evidenceSummary:
        "Synthesizes the host/remote integration failure mode with controlled runtime release management.",
      sources: [SRC_WEBSITE, SRC_DOCS, SRC_CHALLENGE],
    },
  ],
  sources: [
    SRC_WEBSITE,
    SRC_DOCS,
    SRC_GH_ORG,
    SRC_CHALLENGE,
    SRC_RODRIGO,
    SRC_NESTOR,
    SRC_GLASSDOOR_MAIN,
    SRC_GLASSDOOR_CA,
  ],
  disclosure:
    "Illustrative sample briefing built from verified public Zephyr Cloud sources, public engineer profiles, and a public GitHub challenge repository. All practice questions are research-backed inferences—not verified verbatim interview questions.",
};
