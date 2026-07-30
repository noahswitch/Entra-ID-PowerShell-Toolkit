import { NextResponse } from "next/server";
import { getCommandById } from "@/lib/commands";

// GET /api/commands/:id — returns a single command definition.
export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const command = getCommandById(params.id);
  if (!command) {
    return NextResponse.json({ error: "Command not found" }, { status: 404 });
  }
  return NextResponse.json(command);
}
