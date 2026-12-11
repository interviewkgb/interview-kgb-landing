import type { Metadata } from "next";

import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { SunTzuQuoteSection } from "@/components/sections/sun-tzu-quote-section";
import { ManualResearchSection } from "@/components/sections/manual-research-section";
import { WorkflowSection } from "@/components/sections/workflow-section";
import { DossierSection } from "@/components/sections/dossier-section";
import { ComparisonSection } from "@/components/sections/comparison-section";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { AudienceSection } from "@/components/sections/audience-section";
import { EarlyAccessSection } from "@/components/sections/early-access-section";
import { MiniKgbSection } from "@/components/sections/mini-kgb-section";
import { FAQSection } from "@/components/sections/faq-section";

export const metadata: Metadata = {
  title: "Interview KGB — Interview Intelligence for Software Engineers",
  description:
    "Investigate companies, discover documented interview experiences and prepare strategically for your next technical interview with Interview KGB.",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Interview KGB",
    title: "Interview KGB — Interview Intelligence for Software Engineers",
    description:
      "Investigate companies, discover documented interview experiences and prepare strategically for your next technical interview with Interview KGB.",
  },
};

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 w-full">
        <HeroSection />
        <ProblemSection />
        <SunTzuQuoteSection />
        <ManualResearchSection />
        <WorkflowSection />
        <DossierSection />
        <ComparisonSection />
        <TestimonialsSection />
        <AudienceSection />
        <EarlyAccessSection />
        <MiniKgbSection />
        <FAQSection />
      </main>
      <SiteFooter />
    </>
  );
}
