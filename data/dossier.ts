export type Grounding = "direct_evidence" | "inferred" | "general_knowledge";

export interface DossierSource {
  citeIndex?: number;
  label: string;
  shortLabel?: string;
  domain: string;
  kind: string;
  url?: string;
  excerpt?: string;
  verificationStatus?: "verified" | "unverified_excluded";
}

export interface DossierModule {
  number: string;
  category?: string;
  title: string;
  prepValue?: string;
  description: string;
  grounding: Grounding;
  emphasis?: "neutral" | "critical";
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

export interface ChallengeDiscoveryData {
  badgeLabel: string;
  summary: string;
  repoName: string;
  repoUrl: string;
  ownerName: string;
  ownerRole: string;
  ownerUrl: string;
  challengeAreas: string[];
  qualification: string;
}

export interface GlassdoorIntegrityNotice {
  statusLabel: string;
  explanation: string;
  links: Array<{ citeIndex: number; label: string; url: string }>;
}

export interface DossierDataset {
  meta: {
    company: string;
    websiteUrl: string;
    websiteDomain: string;
    role: string;
    roleNote: string;
    jdStatusLabel: string;
    summary: string;
  };
  challengeDiscovery: ChallengeDiscoveryData;
  glassdoorNotice: GlassdoorIntegrityNotice;
  modules: DossierModule[];
  questions: DossierSampleQuestion[];
  sources: DossierSource[];
  disclosure: string;
}

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};

export {
  ZEPHYR_DOSSIER_DATASET,
  ZEPHYR_RESEARCH_FINDINGS,
  type ResearchFinding,
} from "./dossier-zephyr";
