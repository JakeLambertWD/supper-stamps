import { Drawer } from "@mantine/core";
import { MealCard } from "@/components/MealCard";
import type { Country } from "@/types/Country";
import type { MealPhotos } from "@/utils/getMealPhoto";
import styles from "./CountrySheet.module.css";

type CountrySheetProps = {
  country: Country | null;
  mealPhotos: MealPhotos;
  isOpen: boolean;
  onClose: () => void;
};

export function CountrySheet({ country, mealPhotos, isOpen, onClose }: CountrySheetProps) {
  return (
    <Drawer
      opened={isOpen}
      onClose={onClose}
      position="bottom"
      title={country?.name}
      closeButtonProps={{ "aria-label": "Close" }}
      overlayProps={{ color: "#0a1842", backgroundOpacity: 0.65 }}
      classNames={{
        inner: styles.inner,
        content: styles.content,
        header: styles.header,
        title: styles.title,
        body: styles.body,
        close: styles.close,
      }}
    >
      <ul className={styles.meals}>
        {country?.meals.map((meal) => (
          <MealCard key={meal.id} meal={meal} photo={mealPhotos[meal.id]} />
        ))}
      </ul>
    </Drawer>
  );
}
