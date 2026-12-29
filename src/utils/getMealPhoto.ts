import { statSync } from "node:fs";
import path from "node:path";
import type { Meal } from "@/types/Country";
import { canEditMeals } from "@/utils/canEditMeals";

export function getMealPhotoPath(meal: Meal): string {
  return path.join(process.cwd(), "public", "photos", `${meal.id}.jpg`);
}

/** Photo addresses keyed by meal id, leaving out meals without one. */
export type MealPhotos = Record<string, string>;

/**
 * A meal's photo is saved as `public/photos/<meal id>.jpg`. Not every meal has one.
 * Reads the disk, so only call it from a Server Component.
 */
export function getMealPhoto(meal: Meal): string | undefined {
  const file = statSync(getMealPhotoPath(meal), { throwIfNoEntry: false });
  if (!file) return undefined;

  const url = `/photos/${meal.id}.jpg`;

  // A new address each time the file changes, so a replaced photo isn't hidden by the browser's cache.
  return canEditMeals ? `${url}?v=${Math.round(file.mtimeMs)}` : url;
}

export function getMealPhotos(meals: Meal[]): MealPhotos {
  const photos: MealPhotos = {};
  for (const meal of meals) {
    const photo = getMealPhoto(meal);
    if (photo) photos[meal.id] = photo;
  }

  return photos;
}
