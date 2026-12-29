import type { Country, Meal } from "@/types/Country";
import { getCountries } from "@/utils/getCountries";

type MealWithCountry = {
  meal: Meal;
  country: Country;
};

export function findMeal(mealId: string): MealWithCountry | undefined {
  for (const country of getCountries()) {
    const meal = country.meals.find(({ id }) => id === mealId);
    if (meal) return { meal, country };
  }

  return undefined;
}
