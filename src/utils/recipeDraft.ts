import { z } from "zod";

const text = z.string().trim().min(1);

export const recipeDraftSchema = z.object({
  country: text,
  name: text,
  description: text,
  cookingTimeInMinutes: z.number().int().positive(),
  isMeatFree: z.boolean(),
  servings: z.number().int().positive(),
  ingredients: z.array(text).min(1),
  steps: z.array(text).min(1),
});

export type RecipeDraft = z.infer<typeof recipeDraftSchema>;
