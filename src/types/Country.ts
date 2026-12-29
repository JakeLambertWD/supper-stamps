export type Meal = {
  id: string;
  name: string;
  description: string;
  cookingTimeInMinutes: number;
  isMeatFree: boolean;
  dietaryTip?: string;
  sourceNote?: string;
};

export type Country = {
  id: string;
  name: string;
  flag: string;
  meals: Meal[];
};
