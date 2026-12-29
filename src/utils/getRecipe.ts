import { recipes } from "@/data/recipes";
import type { Recipe } from "@/types/Recipe";
import { getAddedMeals } from "@/utils/addedMeals";

export function getRecipe(mealId: string): Recipe | undefined {
  return recipes[mealId] ?? getAddedMeals().find(({ meal }) => meal.id === mealId)?.recipe;
}
