import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json(
    { error: "Issue assignment endpoint is not implemented. Use onboarding assignment actions." },
    { status: 501 }
  );
}
