import { STEPS } from "./workflowData";
import { WorkflowNarrative } from "./WorkflowNarrative";
import { WorkflowOrbitGraphic } from "./WorkflowOrbitGraphic";
import { WorkflowOrbitCard } from "./WorkflowOrbitCard";

export function WorkflowSection() {
  return (
    <section id="how-it-works" className="relative z-20 border-t border-foreground/10 py-24 lg:py-36 px-[clamp(28px,6vw,56px)] overflow-hidden scroll-mt-20">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <WorkflowNarrative />

        <div className="relative w-full max-w-[480px] mx-auto aspect-square shrink-0">
          <WorkflowOrbitGraphic />

          {STEPS.map((step) => (
            <WorkflowOrbitCard key={step.n} step={step} />
          ))}
        </div>
      </div>
    </section>
  );
}
