import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RecipeForm } from "@/components/RecipeForm";
import { canEditMeals } from "@/utils/canEditMeals";
import { worldCountries } from "@/utils/worldCountries";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Add a recipe | Garsy's Recipe Book",
};

export default function AddRecipePage() {
  if (!canEditMeals) notFound();

  return (
    <main className={styles.page}>
      <Link className={styles.back} href="/">
        <svg width="12" height="20" viewBox="0 0 12 20" aria-hidden="true">
          <path
            d="M10 2 2 10l8 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span>Back to stamps</span>
      </Link>

      <h1 className={styles.title}>Add a recipe</h1>
      <p className={styles.intro}>Type it in or paste it. You can add a photo once it’s saved.</p>

      <RecipeForm countryNames={worldCountries.map(({ name }) => name)} />
    </main>
  );
}
