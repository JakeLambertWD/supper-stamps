import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { DeleteMealButton } from "@/components/DeleteMealButton";
import { ImportPhotoButton } from "@/components/ImportPhotoButton";
import { MealFacts } from "@/components/MealFacts";
import { countryStyles } from "@/data/countryStyles";
import { canEditMeals } from "@/utils/canEditMeals";
import { findMeal } from "@/utils/findMeal";
import { getCountries } from "@/utils/getCountries";
import { getMealImage } from "@/utils/getMealImage";
import { getMealPhoto } from "@/utils/getMealPhoto";
import { getRecipe } from "@/utils/getRecipe";
import styles from "./page.module.css";

type MealPageProps = {
  params: Promise<{ mealId: string }>;
};

export function generateStaticParams() {
  return getCountries().flatMap(({ meals }) => meals.map(({ id }) => ({ mealId: id })));
}

export async function generateMetadata({ params }: MealPageProps): Promise<Metadata> {
  const { mealId } = await params;
  const match = findMeal(mealId);
  if (!match) return {};

  return {
    title: `${match.meal.name} | Garsy's Recipe Book`,
    description: match.meal.description,
  };
}

export async function generateViewport({ params }: MealPageProps): Promise<Viewport> {
  const { mealId } = await params;
  const match = findMeal(mealId);
  const countryStyle = match && countryStyles[match.country.id];
  if (!countryStyle) return {};

  return {
    themeColor: [
      { media: "(prefers-color-scheme: light)", color: countryStyle.pageColour },
      { media: "(prefers-color-scheme: dark)", color: "#000000" },
    ],
  };
}

export default async function MealPage({ params }: MealPageProps) {
  const { mealId } = await params;
  const match = findMeal(mealId);
  if (!match) notFound();

  const { meal, country } = match;
  const recipe = getRecipe(meal.id);
  const photo = getMealPhoto(meal);
  const countryStyle = countryStyles[country.id];

  const pageColours = countryStyle && {
    "--country-page": countryStyle.pageColour,
    "--country-panel": countryStyle.panelColour,
    "--country-paper": countryStyle.paperColour,
  };

  return (
    <main className={styles.page} style={pageColours as CSSProperties | undefined}>
      <div className={styles.content}>
        <div className={styles.topBar}>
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
          {canEditMeals && <ImportPhotoButton mealId={meal.id} hasPhoto={Boolean(photo)} />}
        </div>

        <article className={styles.recipe}>
          <header>
            <div
              className={styles.scene}
              style={countryStyle && { backgroundImage: `url("/stamps/${country.id}.svg")` }}
            >
              {photo ? (
                <Image
                  className={styles.photo}
                  src={photo}
                  alt={meal.name}
                  width={1200}
                  height={900}
                  sizes="(min-width: 640px) 560px, 92vw"
                  loading="eager"
                  // The optimiser would keep serving the old picture after an import.
                  unoptimized={canEditMeals}
                />
              ) : (
                <Image
                  className={styles.dish}
                  src={getMealImage(meal)}
                  alt=""
                  width={240}
                  height={240}
                  loading="eager"
                />
              )}
            </div>

            <div
              className={styles.label}
              style={
                countryStyle && {
                  backgroundColor: countryStyle.labelColour,
                  color: countryStyle.textColour,
                }
              }
            >
              <p className={styles.country}>{country.name}</p>
              <h1 className={styles.title}>{meal.name}</h1>
            </div>
          </header>

          <div className={styles.summary}>
            <MealFacts meal={meal} servings={recipe?.servings} sourceUrl={recipe?.sourceUrl} />
            <p className={styles.description}>{meal.description}</p>
            {meal.dietaryTip && <p className={styles.tip}>Tip: {meal.dietaryTip}</p>}
          </div>

          {recipe ? (
            <div className={styles.columns}>
              <section className={styles.ingredientsPanel}>
                <h2 className={styles.heading}>Ingredients</h2>
                <ul className={styles.ingredients}>
                  {recipe.ingredients.map((ingredient) => (
                    <li key={ingredient}>{ingredient}</li>
                  ))}
                </ul>
              </section>

              <section className={styles.method}>
                <h2 className={styles.heading}>Method</h2>
                <ol className={styles.steps}>
                  {recipe.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </section>
            </div>
          ) : (
            <p className={styles.missing}>This recipe hasn’t been written up yet.</p>
          )}
        </article>

        {canEditMeals && <DeleteMealButton meal={meal} />}
      </div>
    </main>
  );
}
