"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { SyntheticEvent } from "react";
import type { Meal } from "@/types/Country";
import { postJson } from "@/utils/postJson";
import type { RecipeDraft } from "@/utils/recipeDraft";
import { toLines } from "@/utils/toLines";
import styles from "./RecipeForm.module.css";

type RecipeFormProps = {
  countryNames: string[];
};

function readRecipe(form: HTMLFormElement): RecipeDraft {
  const fields = new FormData(form);
  const read = (name: string) => String(fields.get(name) ?? "").trim();

  return {
    country: read("country"),
    name: read("name"),
    description: read("description"),
    cookingTimeInMinutes: Number(read("cookingTimeInMinutes")),
    isMeatFree: fields.has("isMeatFree"),
    servings: Number(read("servings")),
    ingredients: toLines(read("ingredients")),
    steps: toLines(read("steps")),
  };
}

export function RecipeForm({ countryNames }: RecipeFormProps) {
  const router = useRouter();
  const [isSaving, setIsSaving] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function save(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;

    const recipe = readRecipe(event.currentTarget);
    // The browser's own checks let a field through when it only holds spaces.
    if (!recipe.name || !recipe.description || !recipe.ingredients.length || !recipe.steps.length) {
      setErrorMessage("Fill in the name, description, ingredients and method.");
      return;
    }

    setErrorMessage(null);
    setIsSaving(true);
    try {
      const meal = await postJson<Meal>("/api/meals", recipe);
      // Clears the home page saved in the browser, which doesn't have the new meal.
      router.refresh();
      router.push(`/meals/${meal.id}`);
    } catch (error) {
      setErrorMessage((error as Error).message);
      setIsSaving(false);
    }
  }

  return (
    <form className={styles.form} onSubmit={save}>
      <label className={styles.field}>
        <span>Recipe name</span>
        <input name="name" required autoComplete="off" />
      </label>

      <label className={styles.field}>
        <span>Country</span>
        <select name="country" required defaultValue="">
          <option value="" disabled>
            Choose a country
          </option>
          {countryNames.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>

      <label className={styles.field}>
        <span>Short description</span>
        <input name="description" required autoComplete="off" />
      </label>

      <div className={styles.pair}>
        <label className={styles.field}>
          <span>Minutes</span>
          <input name="cookingTimeInMinutes" type="number" inputMode="numeric" min={1} required />
        </label>
        <label className={styles.field}>
          <span>Serves</span>
          <input name="servings" type="number" inputMode="numeric" min={1} required />
        </label>
      </div>

      <label className={styles.checkbox}>
        <input name="isMeatFree" type="checkbox" />
        <span>Meat-free</span>
      </label>

      <label className={styles.field}>
        <span>Ingredients, one per line</span>
        <textarea name="ingredients" rows={6} required />
      </label>

      <label className={styles.field}>
        <span>Method, one step per line</span>
        <textarea name="steps" rows={6} required />
      </label>

      {errorMessage && (
        <p className={styles.error} role="alert">
          {errorMessage}
        </p>
      )}

      <button className={styles.save} type="submit" disabled={isSaving}>
        <span>{isSaving ? "Saving…" : "Save recipe"}</span>
      </button>
    </form>
  );
}
