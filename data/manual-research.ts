/**
 * Typed data for the "Manual Research vs. Interview KGB" section.
 *
 * All agent names align with InterviewKGBDemo/5-interview-kgb.tsx.
 * Only publicly available sources and actual supported capabilities are described.
 * Illustrative snippets are explicitly labeled as such.
 */

export interface ManualSourceGroup {
  id: string;
  title: string;
  items: string[];
}

export interface ChaosTabSnippet {
  id: string;
  tabTitle: string;
  sourceBadge: string;
  sourceColor: string;
  url: string;
  tag: string;
  snippet: string;
}

export interface ResearchAgentSpec {
  number: string;
  code: string;
  name: string;
  responsibility: string;
  description: string;
  sources: string[];
  outputSignal: string;
}

export const MANUAL_SOURCE_GROUPS: ManualSourceGroup[] = [
  {
    id: "company-intelligence",
    title: "Company Intelligence",
    items: [
      "Company website and LinkedIn company page.",
      "Products, technology stack and engineering practices.",
      "Engineering blogs and technical publications.",
      "Company news and CEO/CTO interviews.",
    ],
  },
  {
    id: "people-intelligence",
    title: "People Intelligence",
    items: [
      "Hiring manager and relevant engineering team members.",
      "Public LinkedIn profiles and professional backgrounds.",
      "Public GitHub repositories and contributions.",
      "Technical talks, publications and public engineering work.",
    ],
  },
  {
    id: "interview-history",
    title: "Interview History",
    items: [
      "Glassdoor interview reviews.",
      "Reddit candidate discussions.",
      "Indeed reviews and candidate insights.",
      "Previously reported interview questions and stages.",
      "Relevant HackerRank and LeetCode patterns.",
    ],
  },
];

export const MANUAL_CHAOS_SNIPPETS: ChaosTabSnippet[] = [
  {
    id: "reddit",
    tabTitle: "r/cscareerquestions · Loop...",
    sourceBadge: "r/",
    sourceColor: "bg-[#ff4500] text-white",
    url: "reddit.com/r/cscareerquestions/comments/loop_info",
    tag: "CONFLICTING",
    snippet: "“Round 2 was pure system design” vs. “Only LeetCode Hard DP”",
  },
  {
    id: "glassdoor",
    tabTitle: "Glassdoor Interview Reviews",
    sourceBadge: "G",
    sourceColor: "bg-[#0caa41] text-white",
    url: "glassdoor.com/Interview/Engineer-Reviews-Archive",
    tag: "SCATTERED",
    snippet: "Dozens of pages across unrelated teams and older hiring cycles.",
  },
  {
    id: "linkedin",
    tabTitle: "Hiring Manager & Team Profiles",
    sourceBadge: "in",
    sourceColor: "bg-[#0a66c2] text-white",
    url: "linkedin.com/search/results/people/engineering",
    tag: "MANUAL CROSS-CHECK",
    snippet: "12+ public team profiles to inspect for architecture & stack clues.",
  },
  {
    id: "github",
    tabTitle: "Public Engineering Repos",
    sourceBadge: "GH",
    sourceColor: "bg-neutral-200 text-black",
    url: "github.com/company-org/repositories",
    tag: "UNCONNECTED",
    snippet: "Public repos, talks and blog posts sitting in separate tabs.",
  },
];

export const RESEARCH_AGENTS: ResearchAgentSpec[] = [
  {
    number: "01",
    code: "AGENT 01",
    name: "LinkedIn Intelligence Agent",
    responsibility: "Hiring manager and engineering team research",
    description:
      "Examines publicly available team and leadership profiles to map engineering backgrounds and domain focus.",
    sources: ["Public LinkedIn Profiles", "Org & Team Signals"],
    outputSignal: "Team & role context",
  },
  {
    number: "02",
    code: "AGENT 02",
    name: "Company Signals Agent",
    responsibility: "Company context, products and organizational intelligence",
    description:
      "Gathers product updates, engineering blogs, technical publications and public leadership interviews.",
    sources: ["Engineering Blogs", "CEO/CTO Talks & News"],
    outputSignal: "Company tech signals",
  },
  {
    number: "03",
    code: "AGENT 03",
    name: "Role Intelligence Agent",
    responsibility: "Job description analysis and role-specific skill requirements",
    description:
      "Extracts core technical competencies, seniority expectations and evaluation criteria from the target role.",
    sources: ["Job Description", "Role Rubric"],
    outputSignal: "Role criteria",
  },
  {
    number: "04",
    code: "AGENT 04",
    name: "Deep Web & Reddit Agent",
    responsibility: "Candidate-reported interview experiences and public discussions",
    description:
      "Surfaces public candidate discussions and interview accounts across engineering forums and web sources.",
    sources: ["Reddit Threads", "Public Web Sources"],
    outputSignal: "Reported discussions",
  },
  {
    number: "05",
    code: "AGENT 05",
    name: "GitHub & Profile Agent",
    responsibility: "Engineering repositories, public contributions and technical footprint",
    description:
      "Reviews public repositories, open-source tooling and architecture artifacts tied to the engineering team.",
    sources: ["Public GitHub Repos", "OSS Footprint"],
    outputSignal: "Stack & repo evidence",
  },
  {
    number: "06",
    code: "AGENT 06",
    name: "Glassdoor & Market Agent",
    responsibility: "Interview review patterns, company insights and candidate experiences",
    description:
      "Collects candidate-reported interview stages, review patterns and recurring technical themes.",
    sources: ["Glassdoor Reviews", "Indeed & Patterns"],
    outputSignal: "Loop stage patterns",
  },
];

export const DOSSIER_OUTPUT_ITEMS = [
  "Documented interview experiences.",
  "Hiring team and engineering insights.",
  "Company-specific technical signals.",
  "Ranked interview questions.",
  "Supporting source references.",
  "Targeted preparation priorities.",
];
