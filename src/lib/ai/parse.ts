import { calculateFinalScore } from "../scoring/calculate";
import { EvaluationParseError } from "./types";
import type { ParsedEvaluation, ScoreBreakdown } from "./types";

const SECTION_HEADERS = [
  "## WHAT YOU DID RIGHT",
  "## WHAT NEEDS WORK",
  "## WHAT A STRONGER ENGINEER WOULD DO",
  "## ALTERNATIVE APPROACH",
  "## SCORE",
  "## INTERVIEW SIGNAL",
] as const;

type SectionKey =
  | "correctAspects"
  | "specificIssues"
  | "strongerApproach"
  | "alternativeApproach"
  | "score"
  | "interviewSignal";

const HEADER_TO_KEY: Record<(typeof SECTION_HEADERS)[number], SectionKey> = {
  "## WHAT YOU DID RIGHT": "correctAspects",
  "## WHAT NEEDS WORK": "specificIssues",
  "## WHAT A STRONGER ENGINEER WOULD DO": "strongerApproach",
  "## ALTERNATIVE APPROACH": "alternativeApproach",
  "## SCORE": "score",
  "## INTERVIEW SIGNAL": "interviewSignal",
};

const SCORE_LINE_PATTERNS = {
  correctness: /^Correctness:\s*(\d+(?:\.\d+)?)\/10/im,
  approach: /^Approach:\s*(\d+(?:\.\d+)?)\/10/im,
  depth: /^Depth:\s*(\d+(?:\.\d+)?)\/10/im,
  style: /^Code style:\s*(\d+(?:\.\d+)?)\/10/im,
} as const;

export function parseEvaluationResponse(rawText: string): ParsedEvaluation {
  const sections = splitIntoSections(rawText);

  if (!sections.score) {
    throw new EvaluationParseError(
      "Missing ## SCORE section.",
      rawText,
      "## SCORE",
    );
  }

  if (!sections.interviewSignal) {
    throw new EvaluationParseError(
      "Missing ## INTERVIEW SIGNAL section.",
      rawText,
      "## INTERVIEW SIGNAL",
    );
  }

  const scoreBreakdown = parseScoreBreakdown(sections.score, rawText);
  const finalScore =
    parseOverallScore(sections.score) ?? calculateFinalScore(scoreBreakdown);
  const { likelihood, reasoning } = parseInterviewSignal(
    sections.interviewSignal,
    rawText,
  );

  return {
    correctAspects: clean(sections.correctAspects),
    specificIssues: clean(sections.specificIssues),
    strongerApproach: clean(sections.strongerApproach),
    alternativeApproach: clean(sections.alternativeApproach),
    score: finalScore,
    scoreBreakdown,
    interviewPassLikelihood: likelihood,
    interviewPassReasoning: reasoning,
  };
}

function splitIntoSections(rawText: string): Partial<Record<SectionKey, string>> {
  const sections: Partial<Record<SectionKey, string>> = {};

  for (let i = 0; i < SECTION_HEADERS.length; i++) {
    const header = SECTION_HEADERS[i];
    const nextHeader = SECTION_HEADERS[i + 1];
    const key = HEADER_TO_KEY[header];

    const startIndex = rawText.indexOf(header);
    if (startIndex === -1) continue;

    const contentStart = startIndex + header.length;
    const endIndex = nextHeader ? rawText.indexOf(nextHeader) : rawText.length;

    sections[key] = (
      endIndex === -1
        ? rawText.slice(contentStart)
        : rawText.slice(contentStart, endIndex)
    ).trim();
  }

  return sections;
}

function parseScoreBreakdown(scoreSection: string, rawText: string): ScoreBreakdown {
  const breakdown: Partial<ScoreBreakdown> = {};

  for (const [key, pattern] of Object.entries(SCORE_LINE_PATTERNS)) {
    const match = scoreSection.match(pattern);
    if (!match) {
      throw new EvaluationParseError(
        `Could not parse "${key}" from ## SCORE section.`,
        rawText,
        `score.${key}`,
      );
    }
    breakdown[key as keyof ScoreBreakdown] = clamp(parseFloat(match[1]));
  }

  return breakdown as ScoreBreakdown;
}

function parseOverallScore(scoreSection: string): number | null {
  const match = scoreSection.match(/\*\*Overall:\s*(\d+(?:\.\d+)?)\/10\*\*/i);
  return match ? clamp(parseFloat(match[1])) : null;
}

function parseInterviewSignal(
  section: string,
  rawText: string,
): { likelihood: number; reasoning: string } {
  const match = section.match(/\*\*Pass likelihood:\s*(\d+)%\*\*/i);

  if (!match) {
    throw new EvaluationParseError(
      'Could not parse "Pass likelihood" from ## INTERVIEW SIGNAL section.',
      rawText,
      "interviewSignal.likelihood",
    );
  }

  const likelihood = Math.min(100, Math.max(0, parseInt(match[1], 10)));
  const reasoning = section.slice(section.indexOf(match[0]) + match[0].length).trim();

  return { likelihood, reasoning };
}

function clamp(value: number): number {
  return Math.min(10, Math.max(0, value));
}

function clean(text: string | undefined): string {
  return text ? text.trim().replace(/\n{3,}/g, "\n\n") : "";
}
