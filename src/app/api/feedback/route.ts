import { NextResponse } from "next/server";
import { createFeedbackNote } from "@/lib/feedback";
import { feedbackNoteSchema } from "@/lib/validation/feedback";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = feedbackNoteSchema.safeParse(body);

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      const message =
        fieldErrors.message?.[0] ||
        fieldErrors.handle?.[0] ||
        "Please check your note and try again.";

      return NextResponse.json(
        { ok: false, error: message, fieldErrors },
        { status: 400 },
      );
    }

    await createFeedbackNote(parsed.data);

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (error) {
    console.error("Failed to record feedback note", error);
    return NextResponse.json(
      { ok: false, error: "Failed to send feedback." },
      { status: 500 },
    );
  }
}
