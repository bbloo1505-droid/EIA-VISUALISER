import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({ error: "Not implemented in Phase 1" }, { status: 501 });
}
