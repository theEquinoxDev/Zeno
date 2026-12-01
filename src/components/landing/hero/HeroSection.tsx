import { WaitlistForm } from "../waitlist/WaitlistForm";
import { HeroNav } from "./HeroNav";
import { HeroBackground } from "./HeroBackground";
import { HeroFeaturePills } from "./HeroFeaturePills";
import { HeroPerspectiveGrid } from "./HeroPerspectiveGrid";

export interface HeroSectionProps {
  initialTotalPeople: number;
}

export function HeroSection({ initialTotalPeople }: HeroSectionProps) {
  return (
    <section
      aria-label="Hero"
      className="relative w-full min-h-svh bg-background overflow-hidden selection:bg-primary selection:text-background flex flex-col justify-between"
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(21,104,116,0.05) 1px, transparent 0)",
        backgroundSize: "36px 36px",
      }}
    >
      <HeroBackground />

      <HeroNav totalPeople={initialTotalPeople} />

      <div className="relative z-20 flex flex-col items-center justify-center px-6 pt-10 sm:pt-16 pb-6 text-center my-auto max-w-4xl mx-auto">
        <div className="mb-6 inline-flex items-center gap-2.5 border border-foreground/10 px-4 py-2 bg-background/80 backdrop-blur-md shadow-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.26em] text-foreground/45">
            {new Intl.NumberFormat("en-US").format(initialTotalPeople)} joined
          </span>
        </div>

        <h1 className="mb-6 text-[2.5rem] sm:text-[3.6rem] md:text-[4.6rem] font-semibold leading-[1.08] tracking-[-0.035em] text-foreground max-w-4xl text-balance">
          Debug real codebases.<br className="hidden sm:block" />{" "}
          <span className="text-primary">Get senior PR reviews.</span>
        </h1>

        <p className="mb-9 text-base sm:text-lg text-slate-500 max-w-xl leading-relaxed">
          Navigate real codebases, fix production bugs, and get PR-style feedback before the job expects it.
        </p>

        <div id="waitlist" className="w-full max-w-sm mb-9 scroll-mt-24">
          <WaitlistForm />
        </div>

        <HeroFeaturePills />
      </div>

      <HeroPerspectiveGrid />
    </section>
  );
}
