import { LEVEL_CONFIG, computeUserLevel } from "./level";
import type { UserLevelKey } from "./level";

export type ProgressData = {
  currentLevel: UserLevelKey;
  nextLevel: UserLevelKey | null;
  progressPercent: number;
  scoreGapToNextLevel: number | null;
  issueGapToNextLevel: number | null;
};

const LEVEL_ORDER: UserLevelKey[] = ["BEGINNER", "JUNIOR", "MID", "SENIOR", "EXPERT"];

export function getProgressData(
  averageScore: number,
  completedIssues: number,
): ProgressData {
  const currentLevel = computeUserLevel(averageScore, completedIssues);
  const currentIndex = LEVEL_ORDER.indexOf(currentLevel);
  const nextLevel: UserLevelKey | null =
    currentIndex < LEVEL_ORDER.length - 1 ? LEVEL_ORDER[currentIndex + 1] : null;

  const current = LEVEL_CONFIG[currentLevel];
  const rangeSize = current.maxScore - current.minScore;
  const positionInRange = Math.max(0, averageScore - current.minScore);
  const progressPercent =
    rangeSize > 0 ? Math.min(100, Math.round((positionInRange / rangeSize) * 100)) : 100;

  if (!nextLevel) {
    return { currentLevel, nextLevel: null, progressPercent: 100, scoreGapToNextLevel: null, issueGapToNextLevel: null };
  }

  const next = LEVEL_CONFIG[nextLevel];
  const scoreGap = Math.max(0, next.minScore - averageScore);
  const issueGap = Math.max(0, next.minimumIssues - completedIssues);

  return {
    currentLevel,
    nextLevel,
    progressPercent,
    scoreGapToNextLevel: parseFloat(scoreGap.toFixed(1)),
    issueGapToNextLevel: issueGap > 0 ? issueGap : null,
  };
}

export function didLevelUp(previous: UserLevelKey, next: UserLevelKey): boolean {
  return LEVEL_ORDER.indexOf(next) > LEVEL_ORDER.indexOf(previous);
}

export function computeNewAverage(
  currentAverage: number,
  completedCount: number,
  newScore: number,
): number {
  if (completedCount === 0) return newScore;
  return parseFloat(((currentAverage * completedCount + newScore) / (completedCount + 1)).toFixed(2));
}
