export function calculateFinalScore(scores: {
  correctness: number;
  approach: number;
  depth: number;
  style: number;
}): number {
  return (
    scores.correctness * 0.4 +
    scores.approach * 0.3 +
    scores.depth * 0.2 +
    scores.style * 0.1
  );
}
