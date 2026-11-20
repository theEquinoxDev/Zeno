import { PipelineStageNode } from "./PipelineStageNode";
import type { PipelineStage } from "./types";

type Props = {
  stages: PipelineStage[];
  currentStageIndex: number;
};

export function PipelineTrack({ stages, currentStageIndex }: Props) {
  return (
    <div className="border border-foreground/8 divide-y divide-foreground/6 overflow-hidden">
      {stages.map((stage, idx) => (
        <PipelineStageNode
          key={stage.n}
          stage={stage}
          isDone={currentStageIndex > idx}
          isCurrent={currentStageIndex === idx}
        />
      ))}
    </div>
  );
}
