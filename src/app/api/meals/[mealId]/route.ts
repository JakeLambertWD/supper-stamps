import { NextResponse } from "next/server";
import { canEditMeals } from "@/utils/canEditMeals";
import { markMealAsDeleted } from "@/utils/deletedMeals";
import { findMeal } from "@/utils/findMeal";

type MealRouteContext = {
  params: Promise<{ mealId: string }>;
};

export async function DELETE(_request: Request, { params }: MealRouteContext) {
  if (!canEditMeals) return NextResponse.json({ error: "Not available" }, { status: 404 });

  const { mealId } = await params;
  const match = findMeal(mealId);
  if (!match) return NextResponse.json({ error: "Unknown meal" }, { status: 404 });

  markMealAsDeleted(match.meal.id);

  return new NextResponse(null, { status: 204 });
}
