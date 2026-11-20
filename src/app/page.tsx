import type { Metadata } from "next";
import { HeroSection } from "@/components/landing/hero/HeroSection";
import { ProblemSection } from "@/components/landing/problem/ProblemSection";
import { TraceSection } from "@/components/landing/trace/TraceSection";
import { WorkflowSection } from "@/components/landing/workflow/WorkflowSection";
import { GainsSection } from "@/components/landing/gains/GainsSection";
import { PricingSection } from "@/components/landing/pricing/PricingSection";
import { FaqSection } from "@/components/landing/faq/FaqSection";
import { CtaSection } from "@/components/landing/cta/CtaSection";
import { FooterSection } from "@/components/landing/footer/FooterSection";
import { getWaitlistCounts } from "@/lib/waitlist";
import { siteConfig } from "@/lib/seo/site";

export const revalidate = 60;

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const { total } = await getWaitlistCounts();

  return (
    <div className="bg-background min-h-screen text-foreground font-sans selection:bg-primary selection:text-background">
      <HeroSection initialTotalPeople={total} />
      <ProblemSection />
      <TraceSection />
      <WorkflowSection />
      <GainsSection />
      <PricingSection />
      <FaqSection />
      <CtaSection />
      <FooterSection />
    </div>
  );
}
