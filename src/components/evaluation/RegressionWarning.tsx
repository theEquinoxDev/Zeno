import { AlertTriangle } from "@/components/ui/icons";

type RegressionWarningProps = {
  regressionRisks: string;
};

export function RegressionWarning({ regressionRisks }: RegressionWarningProps) {
  if (!regressionRisks.trim()) return null;

  return (
    <section className="border border-amber-400/30 bg-amber-400/5 p-5 space-y-2">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-amber-400">
          Regression risks
        </h3>
      </div>
      <p className="text-sm leading-6 text-foreground/70 font-sans">{regressionRisks}</p>
    </section>
  );
}
