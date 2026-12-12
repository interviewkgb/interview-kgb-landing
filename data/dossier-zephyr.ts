import type {
  DossierDataset,
  DossierSource,
} from "./dossier";

export interface InvestigationStage {
  number: string;
  label: string;
  description: string;
  durationMs: number;
  statusLabel: string;
  sourceLabel?: string;
  sourceUrl?: string;
  highlight?: "challenge" | "glassdoor" | "ready";
}

export const ZEPHYR_INVESTIGATION_STAGES: InvestigationStage[] = [
  {
    number: "01",
    label: "Company Intelligence",
    description:
      "Inspecting Zephyr Cloud's website, product positioning and public company information.",
    durationMs: 2000,
    statusLabel: "MONITORING",
    sourceLabel: "zephyr-cloud.io",
    sourceUrl: "https://zephyr-cloud.io/",
  },
  {
    number: "02",
    label: "Engineering Architecture",
    description:
      "Identifying Module Federation, micro-frontends, deployment architecture, bundlers and infrastructure signals.",
    durationMs: 2000,
    statusLabel: "MONITORING",
    sourceLabel: "docs.zephyr-cloud.io",
    sourceUrl: "https://docs.zephyr-cloud.io/",
  },
  {
    number: "03",
    label: "Engineering Team Research",
    description:
      "Analyzing relevant public profiles and technical contributions.",
    durationMs: 2000,
    statusLabel: "MONITORING",
    sourceLabel: "github.com/ZephyrCloudIO",
    sourceUrl: "https://github.com/ZephyrCloudIO",
  },
  {
    number: "04",
    label: "Public Interview Challenge Found",
    description:
      "A public coding challenge associated with a Zephyr Cloud engineer (Rodrigo Yokota) was discovered — covering bundling, styling configuration, federated applications, and testing.",
    durationMs: 4000,
    statusLabel: "CRITICAL SIGNAL FOUND",
    sourceLabel: "github.com/ryok90/zephyr-interview",
    sourceUrl: "https://github.com/ryok90/zephyr-interview",
    highlight: "challenge",
  },
  {
    number: "05",
    label: "Candidate Experience Research",
    description:
      "Checking Glassdoor interview records; company identity could not be verified as Zephyr Cloud, so unrelated results are excluded from ranking.",
    durationMs: 2000,
    statusLabel: "UNVERIFIED · EXCLUDED",
    sourceLabel: "glassdoor.com",
    sourceUrl:
      "https://www.glassdoor.com/Interview/Zephyr-Interview-Questions-E296695.htm",
    highlight: "glassdoor",
  },
  {
    number: "06",
    label: "Cross-Referencing Signals",
    description:
      "Connecting company architecture, team expertise, public interview challenge scope and role requirements.",
    durationMs: 2000,
    statusLabel: "MONITORING",
  },
  {
    number: "07",
    label: "Technical Topic Extraction",
    description:
      "Identifying relevant engineering subjects and likely interview areas.",
    durationMs: 2000,
    statusLabel: "MONITORING",
  },
  {
    number: "08",
    label: "Question Ranking",
    description:
      "Prioritizing questions according to evidence strength, role relevance and independent supporting signals.",
    durationMs: 2000,
    statusLabel: "MONITORING",
  },
  {
    number: "09",
    label: "Generating Practice Questions",
    description:
      "Creating realistic technical practice questions with source references.",
    durationMs: 2200,
    statusLabel: "SYNTHESIZING",
  },
  {
    number: "10",
    label: "Intelligence Briefing Ready",
    description:
      "Organizing findings into the final company-specific dossier.",
    durationMs: 2000,
    statusLabel: "BRIEFING READY",
    highlight: "ready",
  },
];

const SRC_WEBSITE: DossierSource = {
  citeIndex: 1,
  label: "Zephyr Cloud — Official Website",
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
  domain: "github.com/ZephyrCloudIO",
  kind: "Public repositories",
  url: "https://github.com/ZephyrCloudIO",
  verificationStatus: "verified",
};

const SRC_CHALLENGE: DossierSource = {
  citeIndex: 4,
  label: "Zephyr Interview Challenge (ryok90/zephyr-interview)",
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
  domain: "linkedin.com/in/nstlopez",
  kind: "Team professional profile",
  url: "https://www.linkedin.com/in/nstlopez/",
  excerpt:
    "Platform Engineer at Zephyr Cloud with public focus on Module Federation, software architecture, build tooling (Rspack, Rsbuild, Vite), infrastructure, and AI.",
  verificationStatus: "verified",
};

const SRC_GLASSDOOR_MAIN: DossierSource = {
  citeIndex: 7,
  label: "Glassdoor — Zephyr Interviews (Unverified Match · Excluded)",
  domain: "glassdoor.com",
  kind: "Excluded · Unverified company match",
  url: "https://www.glassdoor.com/Interview/Zephyr-Interview-Questions-E296695.htm",
  verificationStatus: "unverified_excluded",
};

const SRC_GLASSDOOR_CA: DossierSource = {
  citeIndex: 8,
  label: "Glassdoor — Zephyr (CA) Interviews (Unverified Match · Excluded)",
  domain: "glassdoor.com",
  kind: "Excluded · Unverified company match",
  url: "https://www.glassdoor.com/Interview/Zephyr-CA-Interview-Questions-E1551802.htm",
  verificationStatus: "unverified_excluded",
};

export const ZEPHYR_DOSSIER_DATASET: DossierDataset = {
  meta: {
    company: "Zephyr Cloud",
    websiteUrl: "https://zephyr-cloud.io/",
    websiteDomain: "zephyr-cloud.io",
    role: "Platform Engineer",
    roleNote: "Illustrative demo role · No job description attached",
    jdStatusLabel: "JD: Not supplied (Public signals demo)",
    summary:
      "Zephyr Cloud builds deployment infrastructure for modern web applications, with deep involvement in Module Federation and the bundler ecosystem (Rspack, Webpack, Vite, Rsbuild, Nx). Official product sources emphasize immutable build versions, live preview URLs, controlled release promotion, multi-cloud edge delivery, and AI-agent deployment guardrails, while public team profiles highlight TypeScript, Node.js, React, and AWS.",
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
      title: "Company & Product Context",
      description:
        "The team behind Module Federation. Zephyr provides a deployment platform where every build receives its own live preview URL while production releases, rollbacks, and AI-agent guardrails are controlled separately.",
      grounding: "direct_evidence",
      sources: [SRC_WEBSITE, SRC_DOCS, SRC_GH_ORG],
    },
    {
      number: "02",
      title: "Engineering Team Intelligence",
      description:
        "Rodrigo Yokota (Platform Engineer — TypeScript, Node.js, React, Rspack, Webpack, Vite, Nx, AWS; owner of the public challenge repo) and Néstor López (Platform Engineer — Module Federation, build tooling, architecture, infrastructure, AI).",
      grounding: "direct_evidence",
      sources: [SRC_RODRIGO, SRC_NESTOR, SRC_CHALLENGE],
    },
    {
      number: "03",
      title: "Public Interview Challenge",
      description:
        "Public GitHub repository ryok90/zephyr-interview outlines practical assessment themes across four areas: bundling process, styling configuration, federated applications, and testing.",
      grounding: "direct_evidence",
      sources: [SRC_CHALLENGE, SRC_RODRIGO],
    },
    {
      number: "04",
      title: "Engineering Architecture & Technology Stack",
      description:
        "Module Federation, micro-frontends, Rspack, Webpack, Vite, Rsbuild, Nx monorepos, immutable builds, asset fingerprinting, incremental uploads, and multi-cloud edge infrastructure across AWS and Cloudflare.",
      grounding: "direct_evidence",
      sources: [SRC_DOCS, SRC_WEBSITE, SRC_GH_ORG],
    },
    {
      number: "05",
      title: "Interview Question Ranking",
      description:
        "Practice questions are synthesized as explicit inferences from published challenge themes and official platform architecture—excluding unverified third-party Glassdoor records.",
      grounding: "inferred",
      sources: [SRC_CHALLENGE, SRC_DOCS, SRC_GLASSDOOR_MAIN],
    },
  ],
  questions: [
    {
      rank: 1,
      title: "Module Federation & Bundler Debugging",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred from challenge scope",
      text: "A federated application works locally but fails after bundling. How would you isolate whether the problem comes from the host, remote configuration, shared dependencies, or runtime loading?",
      grounding: "inferred",
      evidenceSummary:
        "The public interview challenge README explicitly covers bundling and federated application debugging.",
      sources: [SRC_CHALLENGE, SRC_DOCS],
    },
    {
      rank: 2,
      title: "Styling Configuration Across Federated Apps",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Inferred from challenge scope",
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
      alignmentLabel: "Inferred from challenge scope",
      text: "How would you test a host application and its remote modules together, ensuring that contract or integration failures are caught before release?",
      grounding: "inferred",
      evidenceSummary:
        "The public challenge README explicitly includes testing across federated applications.",
      sources: [SRC_CHALLENGE],
    },
    {
      rank: 4,
      title: "Immutable Deployment & Release Management",
      priorityBadge: "HIGH PRIORITY",
      alignmentLabel: "Company-signal inference",
      text: "How would you design a deployment workflow where every build gets its own immutable preview URL, while production only changes after explicit promotion or approval?",
      grounding: "inferred",
      evidenceSummary:
        "Zephyr publicly describes immutable build versions, independent preview URLs, and controlled release promotion/rollback.",
      sources: [SRC_WEBSITE, SRC_DOCS],
    },
    {
      rank: 5,
      title: "Agentic Deployment Guardrails",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Company-signal inference",
      text: "How would you allow AI coding agents to deploy live preview environments autonomously while enforcing guardrails that prevent unreviewed changes from reaching production?",
      grounding: "inferred",
      evidenceSummary:
        "Zephyr's public product messaging highlights coding agents deploying previews while humans control production releases.",
      sources: [SRC_WEBSITE],
    },
    {
      rank: 6,
      title: "Multi-Cloud Edge Infrastructure",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Company-signal inference",
      text: "What architectural trade-offs arise when serving federated frontend assets from edge networks across multiple cloud providers such as AWS and Cloudflare?",
      grounding: "inferred",
      evidenceSummary:
        "Official documentation and team profiles reference edge delivery and multi-cloud support across AWS and Cloudflare.",
      sources: [SRC_WEBSITE, SRC_DOCS, SRC_RODRIGO],
    },
    {
      rank: 7,
      title: "Shared Dependencies & Runtime Integration",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Inferred from challenge & docs",
      text: "How does Module Federation negotiate shared dependency versions (such as React singletons) at runtime, and how do you handle version skew across independently deployed remotes?",
      grounding: "inferred",
      evidenceSummary:
        "Core intersection of Zephyr's Module Federation heritage and the public challenge's federated runtime scope.",
      sources: [SRC_DOCS, SRC_CHALLENGE, SRC_NESTOR],
    },
    {
      rank: 8,
      title: "Nx & Monorepo Bundler Tooling",
      priorityBadge: "PRIORITY TOPIC",
      alignmentLabel: "Company & team-signal inference",
      text: "When integrating a deployment plugin into Nx workspaces supporting Vite, Rspack, and Webpack, how do you normalize build artifacts and dependency graphs across bundlers?",
      grounding: "inferred",
      evidenceSummary:
        "Both Zephyr's official docs and public Platform Engineer profiles emphasize Rspack, Webpack, Vite, Rsbuild, and Nx.",
      sources: [SRC_DOCS, SRC_RODRIGO, SRC_NESTOR],
    },
    {
      rank: 9,
      title: "Incremental Asset Upload & Fingerprinting",
      priorityBadge: "SUPPORTING TOPIC",
      alignmentLabel: "Company-signal inference",
      text: "How would you implement content-addressable asset fingerprinting so CI/CD builds upload only changed chunks while keeping historical preview URLs immutable?",
      grounding: "inferred",
      evidenceSummary:
        "Zephyr's platform documentation describes asset fingerprinting and fast incremental uploads.",
      sources: [SRC_DOCS, SRC_GH_ORG],
    },
    {
      rank: 10,
      title: "CI/CD, Preview Environments & Automated Validation",
      priorityBadge: "SUPPORTING TOPIC",
      alignmentLabel: "Inferred from challenge & product",
      text: "How would you wire end-to-end verification against ephemeral preview URLs in CI before permitting a release promotion to production?",
      grounding: "inferred",
      evidenceSummary:
        "Combines Zephyr's per-build preview environments with automated integration validation.",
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
