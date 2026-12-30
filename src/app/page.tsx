import Link from "next/link";
import { StampAlbum } from "@/components/StampAlbum";
import { canEditMeals } from "@/utils/canEditMeals";
import { getCountries } from "@/utils/getCountries";
import { getMealPhotos } from "@/utils/getMealPhoto";
import styles from "./page.module.css";

export default function HomePage() {
  const countries = getCountries();
  const mealPhotos = getMealPhotos(countries.flatMap(({ meals }) => meals));

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <h1 className={styles.title}>Garsy&apos;s Recipe Book</h1>
        <p className={styles.intro}>Pick a stamp to see what’s for dinner.</p>
      </header>

      <StampAlbum countries={countries} mealPhotos={mealPhotos} />

      {canEditMeals && (
        <Link className={styles.add} href="/add-recipe">
          <span>Add recipe</span>
        </Link>
      )}
    </main>
  );
}
