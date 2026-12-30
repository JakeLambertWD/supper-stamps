# Garsy's Recipe Book

Dinner ideas grouped by country. Pick a country's stamp to see its meals.

Built with Next.js (App Router), TypeScript, Node and Mantine.

## Run it

Needs Node 20.9 or later.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To see it on a phone, join the same Wi-Fi and open the **Network** address that `npm run dev` prints. `next.config.ts` allows addresses starting 192.168 and names ending `.local`.

## Add a recipe

While running `npm run dev`, the **Add recipe** button on the home page opens a form. Fill it in and save, then use **Add photo** on the new recipe's page if you have a picture. It's free and needs no account.

## Where things are

- `src/data/countries.ts`: every country and meal. Edit this to add more.
- `public/meals/`: one drawing per meal, named after the meal's `id` (such as `shakshuka.svg`). Add one for each new meal. A country's stamp shows its first meal.
- `public/stamps/`: each country's stamp artwork, named after the country's `id` (such as `japan.svg`).
- `src/data/countryStyles.ts`: each country's colours, for its stamp and its recipe pages. A country missing from here gets a plain look.
- `public/photos/`: optional photos for recipe pages and the meals in a country's sheet, 4:3 and named after the meal's `id` (such as `shakshuka.jpg`). Without one, the meal's drawing is shown. While running `npm run dev`, the **Add photo** button on a recipe page saves one here for you, replacing any photo already there.
- `src/data/recipes.ts`: each meal's ingredients and method, keyed by the meal's `id`. Add one for each new meal.
- `src/app/meals/[mealId]/page.tsx`: a meal's recipe page.
- `src/data/addedMeals.json`: meals saved from the **Add recipe** page, with their recipes. Each starts with a copy of `public/plain-plate.svg` as its drawing.
- `src/app/add-recipe/page.tsx`: the **Add recipe** page. `src/components/RecipeForm.tsx` is the form itself.
- `src/utils/worldCountries.ts`: the countries offered in the form.
- `src/data/deletedMeals.json`: ids of meals removed with the **Delete recipe** button, which shows while running `npm run dev`. Nothing else is erased, so take an id out of this list to bring its meal back.
- `src/components/StampAlbum.tsx`: the filters and the grid of stamps.
- `src/components/CountryStamp.tsx`: one country's stamp.
- `src/components/CountrySheet.tsx`: the sheet of meals that slides up from a stamp.
- `src/components/MealCard.tsx`: one meal in the sheet.
- `src/app/globals.css`: the light and dark colours.
- `src/app/page.tsx`: the homepage.
- `src/components/ImportPhotoButton.tsx`: the **Add photo** button, which saves through `src/app/api/meals/[mealId]/photo/route.ts`.
- `src/app/api/countries/route.ts`: `GET /api/countries` returns the same data as JSON.
