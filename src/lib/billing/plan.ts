import type { SubscriptionPlan } from "@/generated/prisma/enums";

export type PlanLimits = {
  dailyEvaluations: number;
  weeklySkips: number;
  instantReferenceSolution: boolean;
  privateSubmissions: boolean;
};

const PLAN_LIMITS: Record<SubscriptionPlan, PlanLimits> = {
  FREE: {
    dailyEvaluations: 5,
    weeklySkips: 2,
    instantReferenceSolution: false,
    privateSubmissions: false,
  },
  PRO: {
    dailyEvaluations: 50,
    weeklySkips: Infinity,
    instantReferenceSolution: true,
    privateSubmissions: true,
  },
  TEAM: {
    dailyEvaluations: 100,
    weeklySkips: Infinity,
    instantReferenceSolution: true,
    privateSubmissions: true,
  },
};

export function getEffectivePlan(
  plan: SubscriptionPlan,
  planExpiresAt?: Date | null,
  now = new Date(),
): SubscriptionPlan {
  if (plan !== "FREE" && planExpiresAt && planExpiresAt < now) {
    return "FREE";
  }
  return plan;
}

export function getPlanLimits(
  plan: SubscriptionPlan,
  planExpiresAt?: Date | null,
  now = new Date(),
): PlanLimits {
  return PLAN_LIMITS[getEffectivePlan(plan, planExpiresAt, now)];
}
