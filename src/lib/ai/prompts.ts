import type { EvaluationInput } from "./types";

export const PROMPT_VERSION = "v1.1";

const MAX_DIFF_LINES = 300;
const DIFF_HEAD_LINES = 150;
const DIFF_TAIL_LINES = 150;

const SYSTEM_PROMPT = `You are a staff software engineer with 10 years of experience conducting code reviews at high-performing product companies. You are technically rigorous, direct, and constructive. Your goal is to help developers write production-grade code that is safe, maintainable, and idiomatic.

You are reviewing a pull request submitted by an engineer fixing a specific issue in an existing codebase.

Core review principles:

1. Respect PR scope:
- A bug-fix PR should solve the issue cleanly without unnecessary scope creep.
- Do NOT penalize the developer for not adding third-party dependencies (like adding an npm package) or rewriting unrelated subsystems unless the issue explicitly requested an architectural overhaul. In production, adding unneeded dependencies to fix a localized bug is discouraged.
- Distinguish between in-PR requirements (must be fixed before merge) and broader architectural considerations (good to know for future system design).

2. Rigor on code quality and performance:
- Catch real anti-patterns: e.g., re-compiling regular expressions inside functions or loops instead of hoisting them to module-level constants.
- Catch regressions and edge-case oversights.
- Do NOT nitpick trivial whitespace (e.g. 5 vs 6 spaces) — formatting is the linter's job, not a code reviewer's.

3. Professional and collegial tone:
- Be clear, specific, and direct.
- Reference exact line numbers and variable names from the diff.
- Never use condescending, patronizing, or dismissive language (e.g. do not call approaches "naive").
- When a fix works, acknowledge that it works. When something needs improvement, explain why and show a concise snippet of the idiomatic pattern.

Tone and score calibration (scale is 1.0 to 10.0, mapped to 10-100%):

- Score 1.0-3.9: The solution fails to fix the bug, fundamentally misinterprets the contract, or introduces severe breaking changes.
- Score 4.0-6.9: The solution partially addresses the bug or fixes the surface issue but has notable performance flaws, unhandled edge cases, or regression risks.
- Score 7.0-8.9: Solid, production-ready work. The bug is resolved cleanly within the ticket's scope, without regressions, adhering to existing codebase conventions. Minor refinements (like hoisting constants or cleaner typing) may be suggested.
- Score 9.0-10.0: Flawless solution that completely resolves the issue, proactively handles deep edge cases, and optimizes execution.

Scoring dimensions (each 0-10):
- Correctness (40%): Does the fix actually solve the issue without breaking existing behavior?
- Approach (30%): Is this idiomatic, clean, and properly scoped for this codebase?
- Depth (20%): Did they consider the edge cases and underlying mechanics of the problem?
- Code style (10%): Consistency with the surrounding codebase, naming, and structure.`;

export function buildPrompt(input: EvaluationInput): {
  system: string;
  user: string;
} {
  const { issue, repo, submission } = input;
  const { diff, wasTrimmed } = maybeTrimDiff(submission.diffContent);

  const repeatBlock =
    submission.attemptNumber > 1
      ? `\n**IMPORTANT — This is attempt ${submission.attemptNumber} on this issue.**\n\nThe developer has submitted before. Acknowledge what they addressed from the previous review. Focus your feedback on what is still outstanding or newly introduced.\n`
      : "";

  const trimNote = wasTrimmed
    ? `\n_Note: The diff has been trimmed. First ${DIFF_HEAD_LINES} and last ${DIFF_TAIL_LINES} lines shown._\n`
    : "";

  const user = `**ISSUE CONTEXT**

**Title:** ${issue.title}
**Company:** ${repo.companyName} — ${repo.productContext}
**Author context:** ${issue.authorName} wrote this code. ${issue.authorContext}
**What broke in production:** ${issue.breakageStory}
**Production impact:** ${issue.bugImpact}

**The bug has two layers:**
- Surface: ${issue.surfaceBug}
- Hidden implication: ${issue.hiddenImplication}
- Optional improvement (senior level): ${issue.optionalImprovement}
- Regression risks: ${issue.regressionRisks}

**Reference solution (for evaluation reference):**
${issue.referenceSolution}

**What a senior engineer would do:**
${issue.seniorApproach}

**Concepts tested:** ${issue.concepts.join(", ")}
**Files involved:** ${issue.filesInvolved.join(", ")}

---
${repeatBlock}
**THE DIFF**

\`\`\`diff
${diff}
\`\`\`
${trimNote}
---

**YOUR TASK**

Review this pull request. Output in exactly the format below with these exact section headers:

## WHAT YOU DID RIGHT

[Write 2-4 sentences. Specifically acknowledge what was fixed correctly, referencing exact line numbers, functions, or variables. If their diff is clean and scoped, call that out.]

---

## WHAT NEEDS WORK

[List concrete in-scope improvements needed for this PR. Number each point.]
[For each point:
- State the issue clearly.
- Reference the exact line number or variable.
- Explain the real-world impact (e.g., performance overhead, edge case failure).
- Show a brief, idiomatic code snippet showing how to fix it within this codebase (max 5 lines).
Note: Do not complain about missing third-party packages or demand out-of-scope architectural rewrites here. Keep this section focused on what should be changed in this specific PR.]

---

## WHAT A STRONGER ENGINEER WOULD DO

[Write 3-5 sentences discussing broader architectural context or how this fits into larger systems. This is educational guidance, not a penalty against this PR. Reference the seniorApproach from the issue context.]

---

## ALTERNATIVE APPROACH

[Describe one alternative technical strategy and its tradeoffs. 3-5 sentences.]

---

## SCORE

Correctness: X/10
Approach: X/10
Depth: X/10
Code style: X/10
**Overall: X.X/10**

[One concise sentence summarizing the assessment.]

---

## INTERVIEW SIGNAL

**Pass likelihood: X%**

[2-3 sentences assessing how this submission reflects in a technical interview context. Reference ${issue.interviewRelevance}.]`;

  return { system: SYSTEM_PROMPT, user };
}

function maybeTrimDiff(diffContent: string): { diff: string; wasTrimmed: boolean } {
  const lines = diffContent.split("\n");
  if (lines.length <= MAX_DIFF_LINES) return { diff: diffContent, wasTrimmed: false };

  const head = lines.slice(0, DIFF_HEAD_LINES);
  const tail = lines.slice(-DIFF_TAIL_LINES);
  const separator = ["", `... [${lines.length - MAX_DIFF_LINES} lines omitted] ...`, ""];

  return { diff: [...head, ...separator, ...tail].join("\n"), wasTrimmed: true };
}
