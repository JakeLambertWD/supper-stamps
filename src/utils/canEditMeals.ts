/**
 * Photos and deletions are saved into the project itself, so they only work while running `next dev`.
 * This also stops visitors to a published site from changing anything.
 */
export const canEditMeals = process.env.NODE_ENV === "development";
