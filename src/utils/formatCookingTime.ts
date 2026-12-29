const MINUTES_IN_AN_HOUR = 60;

export function formatCookingTime(cookingTimeInMinutes: number): string {
  const wholeHours = Math.floor(cookingTimeInMinutes / MINUTES_IN_AN_HOUR);
  const remainingMinutes = cookingTimeInMinutes % MINUTES_IN_AN_HOUR;

  if (wholeHours === 0) return `${remainingMinutes} min`;
  if (remainingMinutes === 0) return `${wholeHours} hr`;
  return `${wholeHours} hr ${remainingMinutes} min`;
}
