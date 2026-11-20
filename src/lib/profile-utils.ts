export type ExtractedSkills = {
  correctness: number;
  approach: number;
  depth: number;
  style: number;
};

export function extractSkillScores(
  evaluations: { scoreBreakdown: unknown }[]
): ExtractedSkills {
  if (evaluations.length === 0) {
    return { correctness: 0, approach: 0, depth: 0, style: 0 };
  }

  let c = 0;
  let a = 0;
  let d = 0;
  let s = 0;
  let count = 0;

  for (const e of evaluations) {
    if (e.scoreBreakdown && typeof e.scoreBreakdown === "object") {
      const b = e.scoreBreakdown as Record<string, unknown>;
      if (typeof b.correctness === "number") {
        c += b.correctness;
        a += typeof b.approach === "number" ? b.approach : 0;
        d += typeof b.depth === "number" ? b.depth : 0;
        s += typeof b.style === "number" ? b.style : 0;
        count++;
      }
    }
  }

  if (count === 0) {
    return { correctness: 0, approach: 0, depth: 0, style: 0 };
  }

  return {
    correctness: Math.round((c / count) * 10) / 10,
    approach: Math.round((a / count) * 10) / 10,
    depth: Math.round((d / count) * 10) / 10,
    style: Math.round((s / count) * 10) / 10,
  };
}
