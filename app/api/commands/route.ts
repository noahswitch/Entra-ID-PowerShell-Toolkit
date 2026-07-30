import { NextResponse } from "next/server";
import { commands } from "@/lib/commands";
import { searchCommands } from "@/lib/search";

// GET /api/commands?q=<search>&category=<category>
// Returns the full command catalog, optionally filtered by search and category.
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") ?? "";
  const category = searchParams.get("category");

  let result = commands;
  if (category) {
    result = result.filter((c) => c.category === category);
  }
  if (q) {
    result = searchCommands(result, q);
  }

  return NextResponse.json({
    count: result.length,
    total: commands.length,
    commands: result,
  });
}
