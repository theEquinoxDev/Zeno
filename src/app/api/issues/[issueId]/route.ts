import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    { error: "Issue detail endpoint is not implemented. Use server-rendered issue pages." },
    { status: 501 }
  );
}
