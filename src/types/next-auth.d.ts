import type { DefaultSession } from "next-auth";
import type { UserLevel, StackType } from "@/generated/prisma/client";


declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      onboardingCompleted: boolean;
      currentLevel: UserLevel;
      selectedStack: StackType | null;
    } & DefaultSession["user"];
  }

  interface User {
    onboardingCompleted: boolean;
    currentLevel: UserLevel;
    selectedStack: StackType | null;
  }
}
