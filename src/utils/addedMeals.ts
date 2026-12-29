import { copyFileSync, existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { countries } from "@/data/countries";
import type { Country, Meal } from "@/types/Country";
import type { Recipe } from "@/types/Recipe";
import type { RecipeDraft } from "@/utils/recipeDraft";
import { worldCountries } from "@/utils/worldCountries";

export type AddedMeal = {
  country: Omit<Country, "meals">;
  meal: Meal;
  recipe: Recipe;
};

const ADDED_MEALS_PATH = path.join(process.cwd(), "src", "data", "addedMeals.json");
const PUBLIC_PATH = path.join(process.cwd(), "public");

/** Meals saved from the Add recipe page. */
export function getAddedMeals(): AddedMeal[] {
  if (!existsSync(ADDED_MEALS_PATH)) return [];

  return JSON.parse(readFileSync(ADDED_MEALS_PATH, "utf8"));
}

function toId(name: string): string {
  return name
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/** Deleted meals keep their ids, so a new meal never picks up an old one's photo. */
function toUnusedMealId(name: string, addedMeals: AddedMeal[]): string {
  const usedIds = new Set([
    ...countries.flatMap(({ meals }) => meals.map(({ id }) => id)),
    ...addedMeals.map(({ meal }) => meal.id),
  ]);
  const id = toId(name) || "meal";
  if (!usedIds.has(id)) return id;

  let suffix = 2;
  while (usedIds.has(`${id}-${suffix}`)) suffix += 1;

  return `${id}-${suffix}`;
}

export function addMeal(draft: RecipeDraft): Meal {
  const addedMeals = getAddedMeals();
  const countryId = toId(draft.country) || "other";
  const knownCountry =
    countries.find(({ id }) => id === countryId) ??
    worldCountries.find(({ name }) => toId(name) === countryId);

  const meal: Meal = {
    id: toUnusedMealId(draft.name, addedMeals),
    name: draft.name,
    description: draft.description,
    cookingTimeInMinutes: draft.cookingTimeInMinutes,
    isMeatFree: draft.isMeatFree,
  };

  addedMeals.push({
    country: {
      id: countryId,
      name: knownCountry?.name ?? draft.country,
      flag: knownCountry?.flag ?? "🍽️",
    },
    meal,
    recipe: { servings: draft.servings, ingredients: draft.ingredients, steps: draft.steps },
  });

  // Every meal needs a drawing. This plain plate can be swapped for a proper one later.
  copyFileSync(
    path.join(PUBLIC_PATH, "plain-plate.svg"),
    path.join(PUBLIC_PATH, "meals", `${meal.id}.svg`),
  );
  writeFileSync(ADDED_MEALS_PATH, `${JSON.stringify(addedMeals, null, 2)}\n`);

  return meal;
}
