import {
  SVG_SIZE,
  CX,
  CY,
  R,
  CIRCUMFERENCE,
  MOTION_PATH,
  STEPS,
  orbitPos,
} from "./workflowData";

export function WorkflowOrbitGraphic() {
  return (
    <>
      <svg
        viewBox={`0 0 ${SVG_SIZE} ${SVG_SIZE}`}
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <path id="zeno-orbit-path" d={MOTION_PATH} fill="none" />
        </defs>

        {STEPS.map((step) => {
          const p = orbitPos(step.angle);
          return (
            <line
              key={step.n}
              x1={CX}
              y1={CY}
              x2={p.x}
              y2={p.y}
              stroke="var(--color-foreground)"
              strokeOpacity="0.05"
              strokeWidth="1"
              strokeDasharray="3 7"
            />
          );
        })}

        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="var(--color-primary)"
          strokeOpacity="0.05"
          strokeWidth="22"
        />

        <circle
          cx={CX}
          cy={CY}
          r={R}
          fill="none"
          stroke="var(--color-primary)"
          strokeOpacity="0.22"
          strokeWidth="1.5"
          strokeDasharray={`${CIRCUMFERENCE / 20} ${CIRCUMFERENCE / 40}`}
        >
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`0 ${CX} ${CY}`}
            to={`360 ${CX} ${CY}`}
            dur="28s"
            repeatCount="indefinite"
          />
        </circle>

        {STEPS.map((step) => {
          const p = orbitPos(step.angle);
          return (
            <circle
              key={step.n}
              cx={p.x}
              cy={p.y}
              r="5"
              fill="var(--color-background)"
              stroke="var(--color-primary)"
              strokeOpacity="0.55"
              strokeWidth="1.5"
            />
          );
        })}

        <circle r="6" fill="var(--color-emerald-500)" opacity="0.9">
          <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
            <mpath href="#zeno-orbit-path" />
          </animateMotion>
        </circle>

        <circle r="3" fill="var(--color-emerald-400)" opacity="0.4">
          <animateMotion dur="9s" begin="-0.4s" repeatCount="indefinite" rotate="auto">
            <mpath href="#zeno-orbit-path" />
          </animateMotion>
        </circle>

        <circle
          cx={CX}
          cy={CY}
          r="64"
          fill="var(--color-background)"
          stroke="var(--color-primary)"
          strokeOpacity="0.18"
          strokeWidth="1"
          strokeDasharray="5 8"
        />
        <circle
          cx={CX}
          cy={CY}
          r="56"
          fill="var(--color-primary)"
          fillOpacity="0.04"
        />
        <circle cx={CX} cy={CY} r="4" fill="var(--color-emerald-500)" opacity="0.8">
          <animate attributeName="r" values="3;5;3" dur="3s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.8;0.3;0.8" dur="3s" repeatCount="indefinite" />
        </circle>
      </svg>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <div className="text-center space-y-1.5">
          <p className="font-mono text-[8px] uppercase tracking-[0.35em] text-primary/50">
            Zeno
          </p>
          <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-foreground/30">
            The Loop
          </p>
        </div>
      </div>
    </>
  );
}
