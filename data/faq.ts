export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    id: "faq-identify-questions",
    question: "How does Interview KGB identify relevant interview questions?",
    answer:
      "It combines candidate-reported interview experiences, public engineering signals and the requirements of your target role to identify relevant topics and formulate targeted questions.",
  },
  {
    id: "faq-match-percentage",
    question: "What does the match percentage mean?",
    answer:
      "It represents how closely a suggested question aligns with the available research signals. It should not be interpreted as a guaranteed probability of being asked.",
  },
  {
    id: "faq-real-experiences",
    question: "Does it use real interview experiences?",
    answer:
      "It investigates publicly available candidate reports and discussions where relevant information exists. It distinguishes documented experiences from research-based inferences.",
  },
  {
    id: "faq-guarantee",
    question: "Does Interview KGB guarantee that I'll pass?",
    answer:
      "No. It helps you understand the company and prepare with more relevant information. Interview performance and hiring decisions remain outside its control.",
  },
  {
    id: "faq-vs-chatgpt",
    question: "How is it different from ChatGPT?",
    answer:
      "Interview KGB combines a structured company research process, candidate experiences, engineering signals and job requirements into an organized intelligence dossier.",
  },
  {
    id: "faq-launch",
    question: "When will Interview KGB launch?",
    answer:
      "We're preparing our Kickstarter campaign. Join the Founder's Early-Access List for launch notifications and early-bird information.",
  },
];
