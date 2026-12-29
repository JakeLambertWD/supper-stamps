import { NextResponse } from "next/server";
import { getCountries } from "@/utils/getCountries";

export function GET() {
  return NextResponse.json(getCountries());
}
