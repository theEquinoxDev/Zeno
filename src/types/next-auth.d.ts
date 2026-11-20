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
    id: string;
    onboardingCompleted?: boolean;
    currentLevel?: UserLevel;
    selectedStack?: StackType | null;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id?: string;
    onboardingCompleted?: boolean;
    currentLevel?: UserLevel;
    selectedStack?: StackType | null;
  }
}
