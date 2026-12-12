/**
 * Testimonials from Rockstar Programmer mentoring clients.
 *
 * NOTE: these describe Rockstar Programmer mentoring experiences — they are
 * not direct reviews of Interview KGB itself. A disclosure is rendered below the
 * videos on the page.
 */
export interface Testimonial {
  id: string;
  name: string;
  title: string;
  quote: string;
  linkedinUrl?: string;
  /** Configurable video source. Left unset until the real assets are added. */
  videoSrc?: string;
  /** Optional poster image shown before playback. */
  poster?: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "testimonial-1",
    name: "Bastián Díaz Olave",
    title: "Senior Software Engineer",
    quote:
      "One of the best things was getting lists of interview questions—the ones that are truly asked—and learning how to answer them like an expert. This made me feel much more confident.",
  },
  {
    id: "testimonial-2",
    name: "Gabriel Menacho",
    title: "Lead Software Engineer",
    linkedinUrl: "https://www.linkedin.com/in/gmenacho/",
    quote:
      "The mock interviews we went through so far were extremely close to real ones. So our 1:1 calls already improved my confidence tremendously.",
  },
  {
    id: "testimonial-3",
    name: "Everton Silva",
    title: "AI Applied Engineer",
    quote:
      "Finally I found out what I am doing wrong ... the way I prepare for interviews, where I look for opportunities, how the market works, how recruiters and interviewers think and what they look for.",
  },
];

export const TESTIMONIAL_DISCLOSURE =
  "These testimonials describe experiences with Rockstar Programmer mentoring and interview preparation. They are not direct reviews of Interview KGB.";
