import { future, type FutureCommit } from "./login-data";

function CommitNode({ c, index }: { c: FutureCommit; index: number }) {
  const dotColor = c.head
    ? "rgb(52 211 153 / 0.75)"
    : `rgba(255 255 255 / ${0.45 - index * 0.05})`;

  const hashColor = c.head
    ? "rgb(110 231 183 / 0.85)"
    : "rgba(255 255 255 / 0.75)";

  return (
    <div className="flex flex-col items-center justify-start h-full">
      <div
        className="w-2 h-2 rounded-full -translate-y-1"
        style={{
          background: dotColor,
          boxShadow: c.head ? "0 0 0 3px rgb(52 211 153 / 0.15)" : "none",
        }}
      />
      <div
        className="text-center mt-4"
        style={{ opacity: c.head ? 0.9 : 0.85 - index * 0.1 }}
      >
        <div className="font-mono text-[9px] mb-0.5" style={{ color: hashColor }}>
          {c.hash}
        </div>
        <div
          className="font-mono text-[11px] leading-tight max-w-[88px]"
          style={{ color: "rgba(255 255 255 / 0.85)" }}
        >
          {c.message}
        </div>
        <div
          className="font-mono text-[9px] mt-1"
          style={{ color: "rgba(255 255 255 / 0.55)" }}
        >
          {c.time}
        </div>
      </div>
    </div>
  );
}

export function FutureTimeline() {
  return (
    <div
      className="absolute right-0 flex items-start gap-8 pr-12"
      style={{ top: "50%", bottom: 0, left: "calc(50% + 152px)" }}
    >
      {future.map((c, i) => (
        <CommitNode key={i} c={c} index={i} />
      ))}
    </div>
  );
}
