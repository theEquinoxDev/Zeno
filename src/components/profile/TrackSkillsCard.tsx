import { Layers, Code2 } from "lucide-react";

type TrackSkillsCardProps = {
  stack?: string | null;
  concepts: string[];
};

export function TrackSkillsCard({ stack, concepts }: TrackSkillsCardProps) {
  return (
    <section className="border border-foreground/10 bg-surface p-5 space-y-4">
      <div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground/45 mb-2">
          <Layers className="h-3.5 w-3.5 text-primary" />
          <span>Primary Track</span>
        </div>
        <p className="text-sm font-semibold text-foreground font-mono">
          {stack?.replace(/_/g, " · ") ?? "Fullstack Development"}
        </p>
      </div>

      <div className="border-t border-foreground/10 pt-4">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-foreground/45 mb-3">
          <Code2 className="h-3.5 w-3.5 text-primary" />
          <span>Concepts Practiced</span>
        </div>
        {concepts.length > 0 ? (
          <div className="flex flex-wrap gap-1.5">
            {concepts.map((c) => (
              <span
                key={c}
                className="border border-foreground/10 bg-background px-2 py-0.5 font-mono text-[10px] text-foreground/75"
              >
                {c}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-xs text-foreground/40 font-mono">
            Concepts will appear as you submit code solutions.
          </p>
        )}
      </div>
    </section>
  );
}
