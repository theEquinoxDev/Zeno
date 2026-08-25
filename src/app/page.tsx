import type { Metadata } from "next";
import { HeroSection } from "@/components/landing/hero/HeroSection";
import { ProblemSection } from "@/components/landing/problem/ProblemSection";
import { TraceSection } from "@/components/landing/trace/TraceSection";
import { ExperienceSection } from "@/components/landing/experience/ExperienceSection";
import { CycleSection } from "@/components/landing/cycle/CycleSection";
import { FaqSection } from "@/components/landing/faq/FaqSection";
import { PricingSection } from "@/components/landing/pricing/PricingSection";
import { OrbitRingSection } from "@/components/landing/orbit/OrbitRingSection";
import { PhraseCycleSection } from "@/components/landing/phrase/PhraseCycleSection";
import { FounderNoteSection } from "@/components/landing/founder/FounderNoteSection";
import { FooterSection } from "@/components/landing/footer/FooterSection";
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
      <CycleSection />
      <FaqSection />
      <PricingSection />
      <OrbitRingSection />
      <PhraseCycleSection />
      <FounderNoteSection />
      <FooterSection />
    </div>
  );
}
