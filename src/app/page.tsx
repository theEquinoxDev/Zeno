import type { Metadata } from "next";
import { HeroSection } from "@/components/landing/HeroSection";
import { ProblemSection } from "@/components/landing/ProblemSection";
import { TraceSection } from "@/components/landing/TraceSection";
import { ExperienceSection } from "@/components/landing/ExperienceSection";
import { PricingSection } from "@/components/landing/PricingSection";
import { FaqSection } from "@/components/landing/FaqSection";
import { FinalCtaSection } from "@/components/landing/FinalCtaSection";
import { FeedbackSection } from "@/components/landing/FeedbackSection";
import { FooterSection } from "@/components/landing/FooterSection";
import { getWaitlistCounts } from "@/lib/waitlist";
import { siteConfig } from "@/lib/seo/site";

export const dynamic = "force-dynamic";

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
      <ExperienceSection />
      <PricingSection />
      <FaqSection />
      <FinalCtaSection />
      <FeedbackSection />
      <FooterSection />
    </div>
  );
}
