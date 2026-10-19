import Image from "next/image";
import { CtaButton } from "@/components/ui/CtaButton";

interface CtaSectionProps {
  headline?: React.ReactNode;
  description?: string;
  primaryCta?: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
}

export function CtaSection({
  headline = (
    <>
      Stop building in isolation.{" "}
      <span className="text-primary">Start navigating real systems.</span>
    </>
  ),
  description = "Pick a simulated codebase, tackle real-world issues, and build the muscle memory to open pull requests with confidence.",
  primaryCta = {
    label: "Start practicing",
    href: "/login",
  },
  secondaryCta = {
    label: "Founder's note",
    href: "/note",
  },
}: CtaSectionProps) {
  return (
    <section className="relative z-20 pt-20 sm:pt-32 bg-background overflow-hidden">
      <div
        className="relative w-full border-t border-foreground/15 bg-gradient-to-b from-surface/90 via-surface/35 to-background pt-24 sm:pt-36 pb-12 sm:pb-16 px-[clamp(24px,5vw,48px)]"
        style={{
          borderTopLeftRadius: "50% clamp(220px, 36vw, 500px)",
          borderTopRightRadius: "50% clamp(220px, 36vw, 500px)",
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none flex justify-center"
          aria-hidden="true"
        >
          <div className="w-[85%] max-w-4xl h-80 bg-[radial-gradient(ellipse_at_top,rgba(21,104,116,0.18)_0%,rgba(0,54,49,0.03)_55%,transparent_75%)] blur-3xl" />
        </div>

        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
          <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-background border-2 border-foreground/15 shadow-xl shadow-foreground/5 p-3 select-none">
            <Image
              src="/logo.png"
              alt="Zeno"
              width={56}
              height={56}
              className="h-full w-full object-contain pointer-events-none"
              priority
            />
          </div>
        </div>

        <div className="relative z-10 max-w-2xl mx-auto text-center mt-2 sm:mt-4 space-y-5">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold tracking-tight text-slate-800 text-balance leading-snug">
            {headline}
          </h2>

          <p className="text-sm sm:text-base text-slate-500 max-w-lg mx-auto leading-relaxed text-balance">
            {description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3">
            <CtaButton
              href={primaryCta.href}
              label={primaryCta.label}
              variant="primary"
              surface="light"
            />
            <CtaButton
              href={secondaryCta.href}
              label={secondaryCta.label}
              variant="secondary"
              surface="light"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
