import { prisma } from "@/lib/prisma";

export type CreateFeedbackNoteInput = {
  message: string;
  handle?: string;
};

export async function createFeedbackNote(input: CreateFeedbackNoteInput) {
  const message = input.message.trim();
  const handle = input.handle?.trim() || null;

  return prisma.feedbackNote.create({
    data: {
      message,
      handle,
    },
    select: {
      id: true,
      createdAt: true,
    },
  });
}
