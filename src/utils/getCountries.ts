import { countries } from "@/data/countries";
import type { Country } from "@/types/Country";
import { getAddedMeals } from "@/utils/addedMeals";
import { getDeletedMealIds } from "@/utils/deletedMeals";

/**
 * Every country that has a meal, with added meals included and deleted ones left out.
 * Reads the disk, so only call it on the server.
 */
export function getCountries(): Country[] {
  const deletedMealIds = new Set(getDeletedMealIds());
  const countriesById = new Map(
    countries.map((country) => [country.id, { ...country, meals: [...country.meals] }]),
  );

  for (const { country, meal } of getAddedMeals()) {
    const existingCountry = countriesById.get(country.id);
    if (existingCountry) existingCountry.meals.push(meal);
    else countriesById.set(country.id, { ...country, meals: [meal] });
  }

  return [...countriesById.values()]
    .map((country) => ({
      ...country,
      meals: country.meals.filter(({ id }) => !deletedMealIds.has(id)),
    }))
    .filter(({ meals }) => meals.length > 0)
    .sort((a, b) => a.name.localeCompare(b.name));
}
