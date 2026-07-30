import { NextResponse } from "next/server";
import { getCategorySummaries } from "@/lib/commands";

// GET /api/categories — returns category metadata with command counts.
export async function GET() {
  return NextResponse.json({ categories: getCategorySummaries() });
}
