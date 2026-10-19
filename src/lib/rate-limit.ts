type DailyUsageInput = {
  used: number;
  resetAt: Date;
  now?: Date;
};

export function getDailyUsage({ used, resetAt, now = new Date() }: DailyUsageInput) {
  const isNewDay =
    now.getUTCFullYear() !== resetAt.getUTCFullYear() ||
    now.getUTCMonth() !== resetAt.getUTCMonth() ||
    now.getUTCDate() !== resetAt.getUTCDate();

  return {
    isNewDay,
    usedToday: isNewDay ? 0 : used,
  };
}
