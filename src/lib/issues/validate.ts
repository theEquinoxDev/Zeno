const MAX_ATTEMPTS = 3;
const MAX_SKIPS_PER_WEEK = 2;
const EDITABLE_STATUSES = new Set(["IN_PROGRESS", "SUBMITTED", "COMPLETED"]);

type AssignmentLike = {
  status: string;
  expiresAt: Date;
};

type SubmissionCountable = {
  submissions: { id: string }[];
};

type SkippableUser = {
  skipsUsedThisWeek: number;
  skipResetAt: Date;
};

export function isEditableAssignmentStatus(status: string): boolean {
  return EDITABLE_STATUSES.has(status);
}

function isExpired(assignment: AssignmentLike, now = new Date()): boolean {
  return now > assignment.expiresAt;
}

export function canSubmit(
  assignment: AssignmentLike & SubmissionCountable,
  now = new Date(),
): { allowed: boolean; reason?: string } {
  if (!isEditableAssignmentStatus(assignment.status)) {
    return { allowed: false, reason: "Assignment is not active." };
  }

  if (isExpired(assignment, now)) {
    return { allowed: false, reason: "Assignment has expired." };
  }

  if (assignment.submissions.length >= MAX_ATTEMPTS) {
    return { allowed: false, reason: `Maximum ${MAX_ATTEMPTS} attempts reached.` };
  }

  return { allowed: true };
}

export function canSkip(
  user: SkippableUser,
  now = new Date(),
): { allowed: boolean; remaining: number } {
  const isNewWeek = isWeekReset(user.skipResetAt, now);
  const used = isNewWeek ? 0 : user.skipsUsedThisWeek;
  const remaining = Math.max(0, MAX_SKIPS_PER_WEEK - used);

  return { allowed: remaining > 0, remaining };
}

function isWeekReset(resetAt: Date, now: Date): boolean {
  const msPerWeek = 7 * 24 * 60 * 60 * 1000;
  return now.getTime() - resetAt.getTime() >= msPerWeek;
}
