import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    { error: "Profile endpoint is not implemented. Use server-rendered profile pages." },
    { status: 501 }
  );
}
