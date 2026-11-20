import { NextResponse } from "next/server";
import { expireStaleAssignments } from "@/lib/issues/expire";

export async function POST(req: Request) {
  const authHeader = req.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { expiredCount } = await expireStaleAssignments();

  return NextResponse.json({
    ok: true,
    expiredCount,
    timestamp: new Date().toISOString(),
  });
}
