export interface NavItem {
  href: string;
  label: string;
}

export const NAVIGATION: NavItem[] = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#the-dossier", label: "The Dossier" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#faq", label: "FAQ" },
];

export const PRIMARY_CTA = {
  href: "#early-access",
  label: "Get Free Beta Access",
};
