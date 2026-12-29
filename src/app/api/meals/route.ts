import { NextResponse } from "next/server";
import { addMeal } from "@/utils/addedMeals";
import { canEditMeals } from "@/utils/canEditMeals";
import { readJsonBody } from "@/utils/readJsonBody";
import { recipeDraftSchema } from "@/utils/recipeDraft";

export async function POST(request: Request) {
  if (!canEditMeals) return NextResponse.json({ error: "Not available" }, { status: 404 });

  const draft = await readJsonBody(request, recipeDraftSchema);
  if (!draft) return NextResponse.json({ error: "Invalid recipe" }, { status: 400 });

  return NextResponse.json(addMeal(draft), { status: 201 });
}
