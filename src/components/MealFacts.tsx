import type { Meal } from "@/types/Country";
import { formatCookingTime } from "@/utils/formatCookingTime";
import styles from "./MealFacts.module.css";

type MealFactsProps = {
  meal: Pick<Meal, "cookingTimeInMinutes" | "isMeatFree" | "sourceNote">;
  servings?: number;
  /** When given, the source note links to the original recipe. */
  sourceUrl?: string;
};

export function MealFacts({ meal, servings, sourceUrl }: MealFactsProps) {
  return (
    <p className={styles.facts}>
      <span>{formatCookingTime(meal.cookingTimeInMinutes)}</span>
      {servings && <span>Serves {servings}</span>}
      {meal.isMeatFree && <span className={styles.meatFree}>Meat-free</span>}
      {meal.sourceNote &&
        (sourceUrl ? (
          <a className={styles.source} href={sourceUrl}>
            {meal.sourceNote}
          </a>
        ) : (
          <span className={styles.source}>{meal.sourceNote}</span>
        ))}
    </p>
  );
}
