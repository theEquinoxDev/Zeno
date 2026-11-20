import { requireOnboarded } from "@/lib/auth-utils";
import { ProtectedShell } from "./ProtectedShell";

export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireOnboarded();

  return (
    <ProtectedShell
      user={{
        name: session.user.name,
        displayName: session.user.name,
        image: session.user.image,
        currentLevel: session.user.currentLevel ?? undefined,
      }}
    >
      {children}
    </ProtectedShell>
  );
}
