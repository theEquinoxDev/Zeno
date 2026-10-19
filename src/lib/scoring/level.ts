export type UserLevelKey = "BEGINNER" | "JUNIOR" | "MID" | "SENIOR" | "EXPERT";

export type LevelInfo = {
  level: UserLevelKey;
  label: string;
  description: string;
  minScore: number;
  maxScore: number;
  minimumIssues: number;
};

export const LEVEL_CONFIG: Record<UserLevelKey, LevelInfo> = {
  BEGINNER: {
    level: "BEGINNER",
    label: "Beginner",
    description: "Still building your instincts for real codebases.",
    minScore: 0,
    maxScore: 3.9,
    minimumIssues: 0,
  },
  JUNIOR: {
    level: "JUNIOR",
    label: "Junior",
    description: "Catching the surface bug. Starting to think about consequences.",
    minScore: 4,
    maxScore: 5.9,
    minimumIssues: 3,
  },
  MID: {
    level: "MID",
    label: "Mid-Level",
    description: "Solid fixes with some depth. Room to be more systematic.",
    minScore: 6,
    maxScore: 7.4,
    minimumIssues: 5,
  },
  SENIOR: {
    level: "SENIOR",
    label: "Senior",
    description: "Thinking about implications, edge cases, and team impact.",
    minScore: 7.5,
    maxScore: 8.9,
    minimumIssues: 8,
  },
  EXPERT: {
    level: "EXPERT",
    label: "Expert",
    description: "Architectural thinking. Sees beyond the immediate fix.",
    minScore: 9,
    maxScore: 10,
    minimumIssues: 12,
  },
};

export function computeUserLevel(
  averageScore: number,
  completedIssues: number,
): UserLevelKey {
  const order: UserLevelKey[] = ["EXPERT", "SENIOR", "MID", "JUNIOR", "BEGINNER"];

  for (const key of order) {
    const config = LEVEL_CONFIG[key];
    if (averageScore >= config.minScore && completedIssues >= config.minimumIssues) {
      return key;
    }
  }

  return "BEGINNER";
}

export function getLevelInfo(level: UserLevelKey): LevelInfo {
  return LEVEL_CONFIG[level];
}
