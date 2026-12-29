import type { Meal } from "@/types/Country";

/** Each meal's drawing is saved as `public/meals/<meal id>.svg`. */
export function getMealImage(meal: Meal): string {
  return `/meals/${meal.id}.svg`;
}
