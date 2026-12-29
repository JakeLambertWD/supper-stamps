import Image from "next/image";
import Link from "next/link";
import { MealFacts } from "@/components/MealFacts";
import type { Meal } from "@/types/Country";
import { canEditMeals } from "@/utils/canEditMeals";
import { getMealImage } from "@/utils/getMealImage";
import styles from "./MealCard.module.css";

type MealCardProps = {
  meal: Meal;
  photo?: string;
};

export function MealCard({ meal, photo }: MealCardProps) {
  return (
    <li className={styles.meal}>
      {photo ? (
        <Image
          className={styles.photo}
          src={photo}
          alt=""
          width={112}
          height={112}
          // The optimiser would keep serving the old picture after an import.
          unoptimized={canEditMeals}
        />
      ) : (
        <Image className={styles.dish} src={getMealImage(meal)} alt="" width={112} height={112} />
      )}

      <div>
        <h3 className={styles.name}>
          <Link className={styles.link} href={`/meals/${meal.id}`}>
            {meal.name}
          </Link>
        </h3>

        <div className={styles.facts}>
          <MealFacts meal={meal} />
        </div>

        <p className={styles.description}>{meal.description}</p>

        {meal.dietaryTip && <p className={styles.tip}>Tip: {meal.dietaryTip}</p>}
      </div>

      <svg className={styles.arrow} width="12" height="20" viewBox="0 0 12 20" aria-hidden="true">
        <path
          d="m2 2 8 8-8 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </li>
  );
}
