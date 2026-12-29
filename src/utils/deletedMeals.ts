import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const DELETED_MEALS_PATH = path.join(process.cwd(), "src", "data", "deletedMeals.json");

/** Ids of meals to leave out of the app. Their data is kept, so removing an id brings its meal back. */
export function getDeletedMealIds(): string[] {
  if (!existsSync(DELETED_MEALS_PATH)) return [];

  return JSON.parse(readFileSync(DELETED_MEALS_PATH, "utf8"));
}

export function markMealAsDeleted(mealId: string) {
  const deletedMealIds = [...new Set([...getDeletedMealIds(), mealId])];
  writeFileSync(DELETED_MEALS_PATH, `${JSON.stringify(deletedMealIds, null, 2)}\n`);
}
