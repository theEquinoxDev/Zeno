import { createHash } from "crypto";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";

import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cache } from "@/lib/cache";
import { runEvaluation } from "@/lib/ai/evaluate";
import { AIProviderError, EvaluationParseError } from "@/lib/ai/types";
import { computeNewAverage, didLevelUp } from "@/lib/scoring/progress";
import { computeUserLevel } from "@/lib/scoring/level";
import type { EvaluationInput } from "@/lib/ai/types";
import type { UserLevelKey } from "@/lib/scoring/level";
import type { EvaluateResponse, ApiError } from "@/types/api";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  let submissionId: string;
  try {
    const body = await req.json();
    if (typeof body?.submissionId !== "string" || !body.submissionId) {
      return NextResponse.json({ error: "submissionId is required." }, { status: 400 });
    }
    submissionId = body.submissionId;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const submission = await prisma.submission.findUnique({
    where: { id: submissionId },
    include: {
      evaluation: true,
      assignment: {
        include: {
          issue: {
            include: {
              repo: {
                select: {
                  companyName: true,
                  productContext: true,
                  teamSize: true,
                },
              },
            },
          },
        },
      },
    },
  });

  if (!submission) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }

  if (submission.userId !== userId) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  if (submission.evaluation) {
    return NextResponse.json({ evaluationId: submission.evaluation.id }, { status: 200 });
  }

  if (submission.status === "EVALUATING") {
    return NextResponse.json({ error: "Evaluation already in progress." }, { status: 409 });
  }

  if (submission.status !== "PENDING") {
    return NextResponse.json(
      { error: `Cannot evaluate a submission with status "${submission.status}".` },
      { status: 409 },
    );
  }

  const { assignment } = submission;
  const { issue } = assignment;
  const { repo } = issue;

  const diffHash = createHash("sha256")
    .update(`${issue.id}:${submission.diffContent}`)
    .digest("hex");

  const memoryCached = cache.get<string>(`eval:${diffHash}`);
  if (memoryCached) {
    return NextResponse.json({ evaluationId: memoryCached } satisfies { evaluationId: string }, { status: 200 });
  }

  const cached = await prisma.evaluationCache.findUnique({
    where: { issueId_diffHash: { issueId: issue.id, diffHash } },
  });

  await prisma.submission.update({
    where: { id: submissionId },
    data: { status: "EVALUATING" },
  });

  const evaluationInput: EvaluationInput = {
    issue: {
      title: issue.title,
      surfaceBug: issue.surfaceBug,
      hiddenImplication: issue.hiddenImplication,
      optionalImprovement: issue.optionalImprovement,
      authorName: issue.authorName,
      authorContext: issue.authorContext,
      breakageStory: issue.breakageStory,
      bugImpact: issue.bugImpact,
      referenceSolution: issue.referenceSolution,
      seniorApproach: issue.seniorApproach,
      regressionRisks: issue.regressionRisks,
      concepts: issue.concepts,
      filesInvolved: issue.filesInvolved,
      interviewRelevance: issue.interviewRelevance,
    },
    repo: {
      companyName: repo.companyName,
      productContext: repo.productContext,
      teamSize: repo.teamSize,
    },
    submission: {
      diffContent: submission.diffContent,
      filesChanged: submission.filesChanged,
      attemptNumber: submission.attemptNumber,
    },
  };

  let evaluationResult;
  let isCached = false;
  let cachedFromId: string | null = null;

  try {
    if (cached) {
      const original = await prisma.evaluation.findUnique({
        where: { id: cached.evaluationId },
      });

      if (original) {
        isCached = true;
        cachedFromId = original.id;
        evaluationResult = {
          parsed: {
            correctAspects: original.correctAspects,
            specificIssues: original.specificIssues,
            strongerApproach: original.strongerApproach,
            alternativeApproach: original.alternativeApproach,
            score: original.score,
            scoreBreakdown: original.scoreBreakdown as {
              correctness: number;
              approach: number;
              depth: number;
              style: number;
            },
            interviewPassLikelihood: original.interviewPassLikelihood,
            interviewPassReasoning: original.interviewPassReasoning,
          },
          rawResponse: "",
          tokensUsed: 0,
          modelUsed: original.modelUsed,
          promptVersion: original.promptVersion,
        };
      } else {
        evaluationResult = await runEvaluation(evaluationInput);
      }
    } else {
      evaluationResult = await runEvaluation(evaluationInput);
    }
  } catch (error) {
    await prisma.submission.update({
      where: { id: submissionId },
      data: { status: "PENDING" },
    });

    if (error instanceof AIProviderError) {
      return NextResponse.json(
        {
          error:
            error.statusCode === 429
              ? "AI provider rate limit reached. Please try again."
              : `AI provider error: ${error.message}`,
        },
        { status: error.statusCode === 429 ? 429 : 502 },
      );
    }

    if (error instanceof EvaluationParseError) {
      console.error("[evaluation] parse error", { submissionId, section: error.missingSection });
      return NextResponse.json({ error: "Evaluation parsing failed. Please try again." }, { status: 500 });
    }

    console.error("[evaluation] unexpected error", error);
    return NextResponse.json({ error: "An unexpected error occurred." }, { status: 500 });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      averageScore: true,
      completedIssues: true,
      currentLevel: true,
      selectedStack: true,
    },
  });

  if (!user) {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }

  const { parsed } = evaluationResult;
  const now = new Date();
  const isFirstCompletion = assignment.status === "SUBMITTED";

  const newCompletedCount = isFirstCompletion ? user.completedIssues + 1 : user.completedIssues;
  const newAverage = isFirstCompletion
    ? computeNewAverage(user.averageScore, user.completedIssues, parsed.score)
    : user.averageScore;

  const previousLevel = user.currentLevel as UserLevelKey;
  const newLevel = computeUserLevel(newAverage, newCompletedCount);
  const leveledUp = didLevelUp(previousLevel, newLevel);

  const [evaluation] = await prisma.$transaction(async (tx) => {
    const evaluation = await tx.evaluation.create({
      data: {
        submissionId,
        correctAspects: parsed.correctAspects,
        specificIssues: parsed.specificIssues,
        strongerApproach: parsed.strongerApproach,
        alternativeApproach: parsed.alternativeApproach,
        seniorSolution: parsed.strongerApproach,
        regressionRisks: "",
        missedDepth: "",
        commonMistakes: "",
        interviewPassLikelihood: parsed.interviewPassLikelihood,
        interviewPassReasoning: parsed.interviewPassReasoning,
        score: parsed.score,
        scoreBreakdown: parsed.scoreBreakdown,
        promptVersion: evaluationResult.promptVersion,
        modelUsed: evaluationResult.modelUsed,
        tokensUsed: evaluationResult.tokensUsed,
        isCached,
        cachedFromId,
        completedAt: now,
      },
    });

    if (!isCached) {
      await tx.evaluationCache.upsert({
        where: { issueId_diffHash: { issueId: issue.id, diffHash } },
        create: { issueId: issue.id, diffHash, evaluationId: evaluation.id, hitCount: 0 },
        update: { hitCount: { increment: 1 } },
      });
    } else if (cached) {
      await tx.evaluationCache.update({
        where: { issueId_diffHash: { issueId: issue.id, diffHash } },
        data: { hitCount: { increment: 1 } },
      });
    }

    await tx.submission.update({
      where: { id: submissionId },
      data: { status: "COMPLETED" },
    });

    await tx.assignment.update({
      where: { id: assignment.id },
      data: { status: "COMPLETED", completedAt: now, finalScore: parsed.score },
    });

    await tx.user.update({
      where: { id: userId },
      data: {
        totalSubmissions: { increment: 1 },
        ...(isFirstCompletion && {
          completedIssues: { increment: 1 },
          averageScore: newAverage,
          currentLevel: newLevel,
        }),
      },
    });

    if (isFirstCompletion && user.selectedStack) {
      await tx.scoreHistory.create({
        data: {
          userId,
          issueId: issue.id,
          evaluationId: evaluation.id,
          score: parsed.score,
          levelAtTime: newLevel,
          stack: user.selectedStack,
        },
      });
    }

    return [evaluation];
  });

  cache.set(`eval:${diffHash}`, evaluation.id, 10 * 60 * 1000);

  return NextResponse.json(
    {
      evaluationId: evaluation.id,
      score: parsed.score,
      scoreBreakdown: parsed.scoreBreakdown,
      leveledUp,
      ...(isFirstCompletion && { newLevel }),
    } satisfies EvaluateResponse,
    { status: 201 },
  );
}
