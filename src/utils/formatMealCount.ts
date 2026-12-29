export function formatMealCount(mealCount: number): string {
  return mealCount === 1 ? "1 meal" : `${mealCount} meals`;
}
