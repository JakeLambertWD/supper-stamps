import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { canEditMeals } from "@/utils/canEditMeals";
import { findMeal } from "@/utils/findMeal";
import { getMealPhotoPath } from "@/utils/getMealPhoto";

const MAX_BYTES = 10 * 1024 * 1024;
const JPEG_START = Buffer.from([0xff, 0xd8, 0xff]);

type PhotoRouteContext = {
  params: Promise<{ mealId: string }>;
};

/** Saves the JPEG in the request body as the meal's photo, replacing any it already has. */
export async function PUT(request: Request, { params }: PhotoRouteContext) {
  if (!canEditMeals) return NextResponse.json({ error: "Not available" }, { status: 404 });

  const { mealId } = await params;
  const match = findMeal(mealId);
  if (!match) return NextResponse.json({ error: "Unknown meal" }, { status: 404 });

  const photo = Buffer.from(await request.arrayBuffer());
  if (photo.length > MAX_BYTES) {
    return NextResponse.json({ error: "Photo is too large" }, { status: 413 });
  }
  if (!photo.subarray(0, JPEG_START.length).equals(JPEG_START)) {
    return NextResponse.json({ error: "Photo must be a JPEG" }, { status: 415 });
  }

  const photoPath = getMealPhotoPath(match.meal);
  await mkdir(path.dirname(photoPath), { recursive: true });
  await writeFile(photoPath, photo);

  return new NextResponse(null, { status: 204 });
}
