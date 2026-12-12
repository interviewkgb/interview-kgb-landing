/**
 * Real Interview KGB research output for adlytics GmbH (AI Engineer),
 * adapted from public/iqi-adlytics-gmbh-ai-engineer-run-4.md.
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
  company: "adlytics GmbH",
  role: "AI Engineer",
  summary:
    "Mannheim-based B2B digital marketing analytics agency (founded 2007, ~15 employees, Adobe Partner) serving Fortune 500 clients including Siemens, Wacker Chemie AG, and Dräger. Delivery centers on PHP/Laravel, Vue.js/Node.js, Adobe Experience Platform, and GDPR-compliant data pipelines.",
};

export const DOSSIER_MODULES: DossierModule[] = [
  {
    number: "01",
    title: "Company & Enterprise Context",
    description:
      "Privately held Adobe Partner (since 2012) in Mannheim, Germany, serving enterprise clients such as Siemens, Wacker Chemie AG, and Dräger.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 1,
        label: "adlytics GmbH — Company & Enterprise Clients",
        domain: "adlytics.de",
        kind: "Company website",
        excerpt:
          "Founded in 2007 in Mannheim, Baden-Württemberg; delivers marketing technology consulting, web analytics, and custom tool development.",
      },
      {
        citeIndex: 2,
        label: "adlytics GmbH — Company Profile",
        domain: "linkedin.com",
        kind: "Company signal",
      },
    ],
  },
  {
    number: "02",
    title: "Hiring Team & Leadership",
    description:
      "Led by Managing Partner Andreas Dierl (since 2007, Dipl.Inf. CS) and Sr. Project Manager Joyce K., with a distributed team across Germany, the US, South Asia, and South Africa.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 3,
        label: "Leadership & Consultant Profiles",
        domain: "linkedin.com",
        kind: "Team signal",
        excerpt:
          "Consultants hold Adobe Analytics Business Practitioner & Developer certifications alongside Python, ML, and automation skills.",
      },
    ],
  },
  {
    number: "03",
    title: "Production Engineering Stack",
    description:
      "PHP (Laravel), TypeScript, Vue.js, Node.js, MySQL/SQL, Docker, AWS, Adobe Analytics/AEP/CJA, MetaRouter, Funnel.io, and Azure Data Factory.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 4,
        label: "Production Stack & Integrations",
        domain: "adlytics.de",
        kind: "Engineering stack",
      },
      {
        citeIndex: 3,
        label: "Leadership & Consultant Profiles",
        domain: "linkedin.com",
        kind: "Team signal",
      },
    ],
  },
  {
    number: "04",
    title: "Role & AI Positioning",
    description:
      "Public openings target Web Developer & Web Analyst; AI/ML signals stem from individual consultant skills (Python, ML, Copilot automation) rather than a standalone AI product line.",
    grounding: "inferred",
    sources: [
      {
        citeIndex: 5,
        label: "Current Openings (Web Dev & Analyst)",
        domain: "adlytics.de/jobs",
        kind: "Job postings",
      },
      {
        citeIndex: 6,
        label: "Target Role Specification",
        domain: "Role specification",
        kind: "Job description",
      },
    ],
  },
  {
    number: "05",
    title: "Source-Linked Evidence",
    description:
      "Every finding separates documented company, team, and job-spec signals from cross-referenced inferences.",
    grounding: "direct_evidence",
    sources: [
      {
        citeIndex: 1,
        label: "adlytics GmbH — Company & Enterprise Clients",
        domain: "adlytics.de",
        kind: "Company website",
      },
      {
        citeIndex: 4,
        label: "Production Stack & Integrations",
        domain: "adlytics.de",
        kind: "Engineering stack",
      },
    ],
  },
];

export const DOSSIER_SAMPLE_QUESTIONS: DossierSampleQuestion[] = [
  {
    rank: 1,
    title: "Stack Integration (Python ML + Laravel/Vue)",
    priorityBadge: "HIGH PRIORITY",
    alignmentLabel: "Strong Evidence Alignment",
    text: "adlytics' stack includes PHP Laravel, Vue.js, Node.js, and Adobe Analytics. How would you integrate a Python-based ML model into this existing architecture?",
    grounding: "direct_evidence",
    evidenceSummary:
      "Evaluates cross-stack integration ability, critical given adlytics' PHP/JavaScript-centered production environment.",
    sources: [
      {
        citeIndex: 4,
        label: "Production Stack & Integrations",
        domain: "adlytics.de",
        kind: "Engineering stack",
        excerpt:
          "Production stack centered on PHP (Laravel), JavaScript/TypeScript, Vue.js, Node.js, MySQL/SQL, Docker, and AWS.",
      },
      {
        citeIndex: 3,
        label: "Leadership & Consultant Profiles",
        domain: "linkedin.com",
        kind: "Team signal",
      },
      {
        citeIndex: 6,
        label: "Target Role Specification",
        domain: "Role specification",
        kind: "Job description",
      },
    ],
  },
  {
    rank: 2,
    title: "GDPR & EU Data Compliance for ML",
    priorityBadge: "HIGH PRIORITY",
    alignmentLabel: "Strong Evidence Alignment",
    text: "You implement GDPR-compliant user data handling systems. How does GDPR constrain the collection and use of user data for ML training in marketing analytics?",
    grounding: "direct_evidence",
    evidenceSummary:
      "GDPR compliance is explicitly part of adlytics' stack and essential for EU-based enterprise marketing analytics.",
    sources: [
      {
        citeIndex: 4,
        label: "Production Stack & Integrations",
        domain: "adlytics.de",
        kind: "Engineering stack",
      },
      {
        citeIndex: 1,
        label: "adlytics GmbH — Company & Enterprise Clients",
        domain: "adlytics.de",
        kind: "Company website",
      },
    ],
  },
  {
    rank: 3,
    title: "Service Strategy & AI Adoption",
    priorityBadge: "PRIORITY TOPIC",
    alignmentLabel: "Cross-Referenced Signal",
    text: "adlytics currently advertises Web Developer and Web Analyst roles, not AI Engineer. How would you propose introducing AI/ML services into a digital marketing agency whose core hiring is web development and analytics?",
    grounding: "inferred",
    evidenceSummary:
      "Synthesizes the gap between adlytics' public job postings and the target AI Engineer role.",
    sources: [
      {
        citeIndex: 5,
        label: "Current Openings (Web Dev & Analyst)",
        domain: "adlytics.de/jobs",
        kind: "Job postings",
      },
      {
        citeIndex: 6,
        label: "Target Role Specification",
        domain: "Role specification",
        kind: "Job description",
      },
    ],
  },
];

export const DOSSIER_VERIFIED_SOURCES: DossierSource[] = [
  {
    citeIndex: 1,
    label: "adlytics GmbH — Company Overview & Enterprise Clients",
    domain: "adlytics.de",
    kind: "Company website",
  },
  {
    citeIndex: 2,
    label: "adlytics GmbH — Company Profile & Headcount",
    domain: "linkedin.com",
    kind: "Company signal",
  },
  {
    citeIndex: 3,
    label: "Leadership & Consultant Engineering Profiles",
    domain: "linkedin.com",
    kind: "Team signal",
  },
  {
    citeIndex: 4,
    label: "Production Stack, Adobe AEP & GDPR Signals",
    domain: "adlytics.de",
    kind: "Engineering stack",
  },
  {
    citeIndex: 5,
    label: "Current Openings (Web Developer & Web Analyst)",
    domain: "adlytics.de/jobs",
    kind: "Job postings",
  },
  {
    citeIndex: 6,
    label: "Target Role Specification (AI Engineer)",
    domain: "Role specification",
    kind: "Job description",
  },
];

export const DOSSIER_SCORE_DISCLOSURE =
  "Sample Interview KGB briefing for adlytics GmbH (AI Engineer). Priority rankings reflect alignment with publicly available research signals—not a guaranteed prediction of exact interview questions.";

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};
