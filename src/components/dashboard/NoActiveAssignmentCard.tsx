import { CheckCircle2 } from "lucide-react";
import { StartAssignmentButton } from "./StartAssignmentButton";

export function NoActiveAssignmentCard() {
  return (
    <section className="space-y-3">
      <h2 className="font-mono text-[11px] uppercase tracking-[0.24em] text-foreground/45">
        Current Assignment
      </h2>
      <div className="border border-dashed border-foreground/15 bg-surface/50 p-8 text-center space-y-4">
        <div className="inline-flex p-3 rounded-full bg-primary/10 border border-primary/20 text-primary">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div className="space-y-1 max-w-md mx-auto">
          <h3 className="text-base font-semibold">No active assignment</h3>
          <p className="text-xs text-foreground/60 leading-relaxed font-sans">
            Ready for your next engineering challenge? Grab your next codebase task to continue leveling up.
          </p>
        </div>
        <div className="pt-2">
          <StartAssignmentButton label="Start Next Issue" />
        </div>
      </div>
    </section>
  );
}
