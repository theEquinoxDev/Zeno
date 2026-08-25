import { redirect } from "next/navigation";

type Props = { params: Promise<{ assignmentId: string }> };

export default async function AssignmentPage({ params }: Props) {
  const { assignmentId } = await params;
  redirect(`/issues/${assignmentId}/editor`);
}
