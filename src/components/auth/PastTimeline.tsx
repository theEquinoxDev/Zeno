import { past, type PastCommit } from "./login-data";

function CommitNode({ c, index }: { c: PastCommit; index: number }) {
  const baseOpacity = 0.3 + index * 0.08;
  const color = c.gap
    ? "rgb(248 113 113 / 0.85)"
    : `rgba(var(--foreground-rgb, 0 0 0) / ${0.4 + index * 0.1})`;

  const dotColor = c.gap
    ? "rgb(248 113 113 / 0.55)"
    : `rgba(var(--foreground-rgb, 0 0 0) / ${0.15 + index * 0.06})`;

  return (
    <div className="flex flex-col items-center justify-end h-full">
      <div className="text-center mb-4">
        <div
          className="font-mono text-[9px] mb-0.5"
          style={{
            color: c.gap
              ? "rgb(248 113 113 / 0.7)"
              : `rgba(var(--foreground-rgb, 0 0 0) / ${baseOpacity})`,
          }}
        >
          {c.hash}
        </div>
        <div
          className="font-mono text-[11px] leading-tight max-w-[88px]"
          style={{ color }}
        >
          {c.message}
        </div>
        <div className="font-mono text-[9px] text-foreground/25 mt-1">{c.time}</div>
      </div>

      <div
        className="w-2 h-2 rounded-full translate-y-1"
        style={{
          background: dotColor,
          boxShadow: c.gap ? "0 0 0 3px rgb(248 113 113 / 0.12)" : "none",
        }}
      />
    </div>
  );
}

export function PastTimeline() {
  return (
    <div
      className="absolute left-0 flex items-end gap-8 pl-12"
      style={{ top: 0, bottom: "50%", right: "50%" }}
    >
      {past.map((c, i) => (
        <CommitNode key={i} c={c} index={i} />
      ))}
    </div>
  );
}
