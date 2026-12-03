import { PipelineStageNode } from "./PipelineStageNode";
import type { ReviewStep } from "./types";

type Props = {
  steps: ReviewStep[];
  currentStepIndex: number;
};

export function PipelineTrack({ steps, currentStepIndex }: Props) {
  return (
    <div className="border border-foreground/10 divide-y divide-foreground/[0.08]">
      {steps.map((step, idx) => (
        <PipelineStageNode
          key={step.id}
          step={step}
          isDone={currentStepIndex > idx}
          isCurrent={currentStepIndex === idx}
        />
      ))}
    </div>
  );
}
