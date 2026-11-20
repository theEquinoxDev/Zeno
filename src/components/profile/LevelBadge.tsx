type Level = "BEGINNER" | "JUNIOR" | "MID" | "SENIOR" | "EXPERT";

const DIFFICULTY_STYLES: Record<Level, string> = {
  BEGINNER: "text-emerald-500 border-emerald-500/30 bg-emerald-500/10",
  JUNIOR: "text-primary border-primary/30 bg-primary/10",
  MID: "text-amber-400 border-amber-400/30 bg-amber-400/10",
  SENIOR: "text-secondary border-secondary/30 bg-secondary/10",
  EXPERT: "text-red-400 border-red-400/30 bg-red-400/10",
};

export function LevelBadge({ level }: { level: Level | string }) {
  const normalized = (level || "MID").toUpperCase() as Level;
  const style = DIFFICULTY_STYLES[normalized] ?? DIFFICULTY_STYLES.MID;

  return (
    <span
      className={`inline-flex items-center font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 border ${style}`}
    >
      {level}
    </span>
  );
}
