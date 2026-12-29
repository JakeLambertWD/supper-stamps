"use client";

import { useState } from "react";
import { useAlbumState } from "@/components/AlbumStateProvider";
import { CountrySheet } from "@/components/CountrySheet";
import { CountryStamp } from "@/components/CountryStamp";
import type { Country, Meal } from "@/types/Country";
import type { MealPhotos } from "@/utils/getMealPhoto";
import styles from "./StampAlbum.module.css";

const QUICK_MEAL_MINUTES = 30;

/** Roughly the stamps visible on a desktop before scrolling. */
const STAMPS_NEAR_TOP = 15;

type MealFilter = {
  id: string;
  label: string;
  matches: (meal: Meal) => boolean;
};

const MEAL_FILTERS: MealFilter[] = [
  { id: "all", label: "All", matches: () => true },
  {
    id: "quick",
    label: `${QUICK_MEAL_MINUTES} min or less`,
    matches: (meal) => meal.cookingTimeInMinutes <= QUICK_MEAL_MINUTES,
  },
  { id: "meat-free", label: "Meat-free", matches: (meal) => meal.isMeatFree },
];

type StampAlbumProps = {
  countries: Country[];
  mealPhotos: MealPhotos;
};

export function StampAlbum({ countries, mealPhotos }: StampAlbumProps) {
  const [{ activeFilterId, openCountryId }, setAlbumState] = useAlbumState();
  // Outlives openCountryId so the sheet keeps its content while it slides away.
  const [sheetCountryId, setSheetCountryId] = useState(openCountryId);

  const activeFilter =
    MEAL_FILTERS.find((filter) => filter.id === activeFilterId) ?? MEAL_FILTERS[0];

  const matchingCountries = countries
    .map((country) => ({ ...country, meals: country.meals.filter(activeFilter.matches) }))
    .filter((country) => country.meals.length > 0);

  const sheetCountry = matchingCountries.find((country) => country.id === sheetCountryId) ?? null;

  function openCountry(countryId: string) {
    setSheetCountryId(countryId);
    setAlbumState((state) => ({ ...state, openCountryId: countryId }));
  }

  function closeCountry() {
    setAlbumState((state) => ({ ...state, openCountryId: null }));
  }

  function selectFilter(filterId: string) {
    setAlbumState((state) => ({ ...state, activeFilterId: filterId }));
  }

  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filter meals">
        {MEAL_FILTERS.map((filter) => (
          <button
            key={filter.id}
            type="button"
            className={styles.filter}
            aria-pressed={filter.id === activeFilter.id}
            onClick={() => selectFilter(filter.id)}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <ul className={styles.stamps}>
        {matchingCountries.map((country, index) => (
          <li key={country.id}>
            <CountryStamp
              country={country}
              isNearTop={index < STAMPS_NEAR_TOP}
              onOpen={() => openCountry(country.id)}
            />
          </li>
        ))}
      </ul>

      <CountrySheet
        country={sheetCountry}
        mealPhotos={mealPhotos}
        // Deleting a country's last meal leaves nothing to show.
        isOpen={openCountryId !== null && sheetCountry !== null}
        onClose={closeCountry}
      />
    </>
  );
}
