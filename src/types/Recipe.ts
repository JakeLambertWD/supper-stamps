export type Recipe = {
  servings: number;
  ingredients: string[];
  steps: string[];
  /** Link to the original, for a meal based on someone else's recipe. */
  sourceUrl?: string;
};
