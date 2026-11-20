import { AlertCircle } from "@/components/ui/icons";

type BugImpactBannerProps = {
  bugImpact: string;
};

export function BugImpactBanner({ bugImpact }: BugImpactBannerProps) {
  if (!bugImpact?.trim()) return null;

  return (
    <section className="border border-rose-500/25 bg-rose-950/20 p-4 space-y-2">
      <div className="flex items-center gap-2">
        <AlertCircle className="h-3.5 w-3.5 text-rose-400 shrink-0" />
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-rose-400 font-semibold">
          Production incident
        </h3>
      </div>
      <p className="text-xs leading-relaxed text-rose-100/90 font-sans">
        {bugImpact}
      </p>
    </section>
  );
}
