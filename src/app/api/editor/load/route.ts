import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json(
    { error: "Editor load endpoint is not implemented. Use the editor page data loader." },
    { status: 501 }
  );
}
