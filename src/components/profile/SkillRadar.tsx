type SkillRadarProps = {
  scores: {
    correctness?: number;
    approach?: number;
    depth?: number;
    style?: number;
  };
  size?: number;
  title?: string;
};

const DIMENSIONS = [
  { key: "correctness" as const, label: "Correctness", angle: -90 },
  { key: "approach" as const, label: "Approach", angle: 0 },
  { key: "depth" as const, label: "Depth", angle: 90 },
  { key: "style" as const, label: "Style", angle: 180 },
];

function polar(angleDeg: number, radius: number, cx: number, cy: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
}

function toPath(points: { x: number; y: number }[]): string {
  return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ") + " Z";
}

function GridRings({ cx, cy, maxRadius }: { cx: number; cy: number; maxRadius: number }) {
  return (
    <>
      {[0.25, 0.5, 0.75, 1.0].map((r) => {
        const pts = DIMENSIONS.map(({ angle }) => polar(angle, r * maxRadius, cx, cy));
        return (
          <path key={r} d={toPath(pts)} fill="none" stroke="currentColor" className="text-foreground/10" strokeWidth={1} />
        );
      })}
    </>
  );
}

function AxisLines({ cx, cy, maxRadius }: { cx: number; cy: number; maxRadius: number }) {
  return (
    <>
      {DIMENSIONS.map(({ key, angle }) => {
        const end = polar(angle, maxRadius, cx, cy);
        return (
          <line key={key} x1={cx} y1={cy} x2={end.x} y2={end.y} stroke="currentColor" className="text-foreground/10" strokeWidth={1} />
        );
      })}
    </>
  );
}

function AxisLabels({ cx, cy, maxRadius }: { cx: number; cy: number; maxRadius: number }) {
  return (
    <>
      {DIMENSIONS.map(({ key, label, angle }) => {
        const pos = polar(angle, maxRadius + 18, cx, cy);
        return (
          <text
            key={key}
            x={pos.x}
            y={pos.y}
            textAnchor="middle"
            dominantBaseline="middle"
            className="fill-foreground/45 font-mono"
            style={{ fontSize: "9px", textTransform: "uppercase", letterSpacing: "0.1em" }}
          >
            {label}
          </text>
        );
      })}
    </>
  );
}

export function SkillRadar({
  scores,
  size = 220,
  title = "Skill distribution",
}: SkillRadarProps) {
  const cx = size / 2;
  const cy = size / 2;
  const maxRadius = size / 2 - 34;

  const points = DIMENSIONS.map(({ key, angle }) => {
    const rawVal = scores[key] ?? 0;
    const value = Math.min(10, Math.max(0, rawVal));
    return polar(angle, (value / 10) * maxRadius, cx, cy);
  });

  const hasData = Object.values(scores).some((v) => (v ?? 0) > 0);

  return (
    <section className="border border-foreground/10 bg-surface p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-foreground/45">
          {title}
        </h3>
        <span className="font-mono text-[10px] text-foreground/35 uppercase tracking-widest">
          4-axis profile
        </span>
      </div>

      <div className="flex flex-col items-center justify-center">
        <div className="relative py-2">
          <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="overflow-visible">
            <GridRings cx={cx} cy={cy} maxRadius={maxRadius} />
            <AxisLines cx={cx} cy={cy} maxRadius={maxRadius} />

            <path
              d={toPath(points)}
              fill="currentColor"
              className="text-primary/20"
              stroke="currentColor"
              strokeWidth={2}
              style={{ color: "var(--color-primary, #00897b)" }}
            />

            {points.map((p, i) => (
              <circle key={DIMENSIONS[i].key} cx={p.x} cy={p.y} r={3} fill="currentColor" className="text-primary" />
            ))}

            <AxisLabels cx={cx} cy={cy} maxRadius={maxRadius} />
          </svg>
        </div>

        {!hasData && (
          <p className="mt-2 text-xs font-mono text-foreground/40 text-center">
            Complete your first review to calibrate your skill radar.
          </p>
        )}
      </div>
    </section>
  );
}
