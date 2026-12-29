import Image from "next/image";
import { countryStyles } from "@/data/countryStyles";
import type { Country } from "@/types/Country";
import { formatMealCount } from "@/utils/formatMealCount";
import { getMealImage } from "@/utils/getMealImage";
import styles from "./CountryStamp.module.css";

type CountryStampProps = {
  country: Country;
  isNearTop: boolean;
  onOpen: () => void;
};

export function CountryStamp({ country, isNearTop, onOpen }: CountryStampProps) {
  const countryStyle = countryStyles[country.id];

  return (
    <button type="button" className={styles.stamp} aria-haspopup="dialog" onClick={onOpen}>
      <span className={styles.paper}>
        <span className={styles.picture}>
          <span
            className={styles.scene}
            style={countryStyle && { backgroundImage: `url("/stamps/${country.id}.svg")` }}
          >
            <Image
              className={styles.dish}
              src={getMealImage(country.meals[0])}
              alt=""
              width={240}
              height={240}
              loading={isNearTop ? "eager" : "lazy"}
            />
          </span>
          <span
            className={styles.label}
            style={
              countryStyle && {
                backgroundColor: countryStyle.labelColour,
                color: countryStyle.textColour,
              }
            }
          >
            <span className={styles.name}>{country.name}</span>
            <span className={styles.count}>{formatMealCount(country.meals.length)}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
