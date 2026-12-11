export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    id: "faq-who-is-it-for",
    question: "Who is Interview KGB designed for?",
    answer:
      "Primarily mid-to-senior software engineers preparing for technical interviews at international companies.",
  },
  {
    id: "faq-actual-questions",
    question: "Does Interview KGB provide actual interview questions?",
    answer:
      "It can surface questions documented in candidate experiences where available. It also identifies potential questions and technical topics based on research. These are different types of findings and should not be confused.",
  },
  {
    id: "faq-predict-questions",
    question: "Can it predict exactly what my interviewer will ask?",
    answer:
      "No. Interview formats and questions vary. Interview KGB provides research and preparation guidance, not guaranteed predictions.",
  },
  {
    id: "faq-vs-chatgpt",
    question: "How is it different from asking ChatGPT?",
    answer:
      "Interview KGB organizes company-specific research, candidate experiences and public technical information into a structured investigation. Its value is in the research process and evidence-based briefing, not simply generating questions.",
  },
  {
    id: "faq-guarantee",
    question: "Does it guarantee that I'll pass my interview?",
    answer:
      "No. It helps you understand the company and prepare more strategically. Your performance and the hiring decision remain outside its control.",
  },
  {
    id: "faq-launch",
    question: "When will Interview KGB launch?",
    answer:
      "We're preparing our Kickstarter campaign. Join the early-access list to receive the launch notification.",
  },
];
