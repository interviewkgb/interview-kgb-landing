export interface MiniKgbStep {
  number: string;
  title: string;
  description: string;
}

export const MINI_KGB_META = {
  eyebrow: "DIY BLUEPRINT // OPEN METHODOLOGY",
  title: "Create MiniKGB Yourself",
  subtitle: "Build your own interview question prediction engine.",
  scrollHeading: "Build Your Own Interview Question Prediction Engine",
  closingLead: "The result:",
  closingBody:
    "An evidence-based intelligence engine that identifies likely interview topics, generates relevant practice questions and helps candidates prioritize their preparation.",
  closingDisclaimer:
    "Predictions are probabilistic, not guarantees of what an interviewer will ask.",
};

export const MINI_KGB_STEPS: MiniKgbStep[] = [
  {
    number: "01",
    title: "Collect company intelligence.",
    description:
      "Gather job descriptions, recruiter notes, Glassdoor and Reddit interview reports, LinkedIn profiles, engineering blogs, GitHub repositories and technical publications.",
  },
  {
    number: "02",
    title: "Build a dataset.",
    description:
      "Store everything in a structured database. Include company, job title, seniority, interview stage, source, date and extracted technical topics.",
  },
  {
    number: "03",
    title: "Clean and normalize the data.",
    description:
      "Remove duplicates, irrelevant records and outdated information. Identify technologies, skills, engineering concepts and interview questions.",
  },
  {
    number: "04",
    title: "Create an interview taxonomy.",
    description:
      "Classify information into categories such as System Design, Algorithms, Databases, Backend Engineering, Distributed Systems and Behavioral Questions.",
  },
  {
    number: "05",
    title: "Generate embeddings.",
    description:
      "Convert job descriptions, historical interview questions and engineering articles into vector representations. Use semantic similarity to identify related information, even when different terminology is used.",
  },
  {
    number: "06",
    title: "Identify likely interview topics.",
    description:
      "Combine job requirements, historical interview reports and company engineering signals to generate candidate topics and question categories.",
  },
  {
    number: "07",
    title: "Build a ranking algorithm.",
    description:
      "Score each candidate using role similarity, seniority, source reliability, recency, frequency and independent evidence. Start with weighted scoring.",
  },
  {
    number: "08",
    title: "Add machine learning.",
    description:
      "Once you have enough labeled historical interview data, train an XGBoost model to rank likely topics based on previous interview outcomes.",
  },
  {
    number: "09",
    title: "Generate predicted questions.",
    description:
      "Use an LLM to transform the highest-ranked topics into realistic, company-specific practice questions. Attach supporting evidence to every prediction.",
  },
  {
    number: "10",
    title: "Evaluate and improve.",
    description:
      "Compare predictions against actual interview questions. Measure Precision@5, Recall@10 and ranking quality. Use new interview reports to continuously improve the system.",
  },
];
