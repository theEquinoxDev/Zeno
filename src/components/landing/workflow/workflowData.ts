import type { LucideIcon } from "lucide-react";
import { AlertCircle, GitBranch, Code2, Layers } from "lucide-react";

export interface WorkflowStep {
  angle: number;
  label: string;
  sublabel: string;
  n: string;
  Icon: LucideIcon;
}

export const SVG_SIZE = 500;
export const CX = SVG_SIZE / 2;
export const CY = SVG_SIZE / 2;
export const R = 158;

function rad(deg: number): number {
  return (deg * Math.PI) / 180;
}

export function orbitPos(angleDeg: number): { x: number; y: number } {
  return {
    x: CX + R * Math.cos(rad(angleDeg)),
    y: CY + R * Math.sin(rad(angleDeg)),
  };
}

export function getOrbitCardPercent(angleDeg: number): { xPct: number; yPct: number } {
  const p = orbitPos(angleDeg);
  return {
    xPct: (p.x / SVG_SIZE) * 100,
    yPct: (p.y / SVG_SIZE) * 100,
  };
}

export const STEPS: WorkflowStep[] = [
  {
    angle: -90,
    label: "Real Issue",
    sublabel: "Bug in code you didn't write",
    n: "01",
    Icon: AlertCircle,
  },
  {
    angle: 0,
    label: "Navigate",
    sublabel: "Trace files, follow data flows",
    n: "02",
    Icon: GitBranch,
  },
  {
    angle: 90,
    label: "Write Fix",
    sublabel: "Implement the change, open a PR",
    n: "03",
    Icon: Code2,
  },
  {
    angle: 180,
    label: "AI Review",
    sublabel: "Feedback on approach, not just output",
    n: "04",
    Icon: Layers,
  },
];

export const MOTION_PATH = [
  `M ${CX},${CY - R}`,
  `A ${R},${R} 0 1,1 ${CX},${CY + R}`,
  `A ${R},${R} 0 1,1 ${CX},${CY - R}`,
  "Z",
].join(" ");

export const CIRCUMFERENCE = 2 * Math.PI * R;
