/**
 * Illustrative dossier content used by the dossier preview.
 *
 * IMPORTANT: this is sample data only — it demonstrates what an Interview
 * KGB dossier looks like. It is not real company research and must never be
 * presented as such. The "SAMPLE — ILLUSTRATIVE" badge is shown in the UI.
 */
export type Grounding = "direct_evidence" | "inferred" | "general_knowledge";

export interface DossierSource {
  label: string;
  domain: string;
  kind: string;
}

export interface DossierModule {
  number: string;
  title: string;
  description: string;
  grounding: Grounding;
  sources: DossierSource[];
}

export const DOSSIER_MODULES: DossierModule[] = [
  {
    number: "01",
    title: "Company & Engineering Intelligence",
    description:
      "Products, engineering environment, technology choices and relevant technical context for the target company.",
    grounding: "direct_evidence",
    sources: [
      { label: "Engineering blog", domain: "engineering.blog.example", kind: "web_research · tech_stack" },
      { label: "Job description", domain: "job_description", kind: "job_description" },
    ],
  },
  {
    number: "02",
    title: "Interview Experience Research",
    description:
      "Documented interview experiences and questions shared by previous candidates, where available.",
    grounding: "inferred",
    sources: [
      { label: "Candidate thread", domain: "reddit.com", kind: "web_research · interview_report" },
      { label: "Review archive", domain: "glassdoor.com", kind: "web_research · interview_review" },
    ],
  },
  {
    number: "03",
    title: "Role-Specific Expectations",
    description:
      "Required competencies, technical skills and potential evaluation areas extracted from the job description.",
    grounding: "direct_evidence",
    sources: [
      { label: "Job posting", domain: "jobs.linkedin.com", kind: "linkedin" },
    ],
  },
  {
    number: "04",
    title: "Technical Preparation Brief",
    description:
      "Relevant technical topics, potential discussion areas and recommended preparation priorities.",
    grounding: "inferred",
    sources: [
      { label: "Team LinkedIn profiles", domain: "linkedin.com", kind: "web_research · leadership_tech" },
    ],
  },
  {
    number: "05",
    title: "Questions Worth Asking",
    description:
      "Thoughtful technical and strategic questions that demonstrate your understanding of the company's engineering challenges.",
    grounding: "general_knowledge",
    sources: [
      { label: "Interview playbook", domain: "internal_guidance", kind: "general_knowledge" },
    ],
  },
];

export const GROUNDING_LABELS: Record<Grounding, string> = {
  direct_evidence: "Direct Evidence",
  inferred: "Inferred",
  general_knowledge: "General Knowledge",
};
