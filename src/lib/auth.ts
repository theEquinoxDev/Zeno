import NextAuth, { type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Adapter } from "next-auth/adapters";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,

  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
      authorization: {
        params: {
          prompt: "select_account",
        },
      },
    }),

    GitHubProvider({
      clientId: process.env.GITHUB_CLIENT_ID!,
      clientSecret: process.env.GITHUB_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "read:user user:email",
        },
      },
    }),
  ],

  session: {
    strategy: "database",
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    async session({ session, user }) {
      if (session.user) {
        const u = user as typeof user & {
          onboardingCompleted: boolean;
          currentLevel: string;
          selectedStack: string | null;
        };
        session.user.id = u.id;
        session.user.onboardingCompleted = u.onboardingCompleted ?? false;
        session.user.currentLevel = u.currentLevel ?? "JUNIOR";
        session.user.selectedStack = u.selectedStack ?? null;
      }
      return session;
    },

    async signIn({ user, account, profile }) {
      if (!user.email) return false;

      if (account?.provider === "github" && profile) {
        const gh = profile as {
          login?: string;
          avatar_url?: string;
          html_url?: string;
          id?: number;
        };

        try {
          await prisma.user.update({
            where: { email: user.email },
            data: {
              githubUsername: gh.login ?? null,
              githubAvatarUrl: gh.avatar_url ?? null,
              githubProfileUrl: gh.html_url ?? null,
              githubId: gh.id != null ? String(gh.id) : null,
            },
          });
        } catch (error) {
          console.error("[auth] Failed to sync GitHub profile fields:", error);
        }
      }

      return true;
    },
  },

  events: {
    async createUser({ user }) {
      if (!user.email) return;

      try {
        await prisma.waitlistEntry.updateMany({
          where: { email: user.email, userId: null },
          data: { userId: user.id },
        });
      } catch (error) {
        console.error("[auth] Failed to link waitlist entry to new user:", error);
      }
    },
  },

  debug: process.env.NODE_ENV === "development",
  secret: process.env.NEXTAUTH_SECRET,
};

export const { handlers, auth } = NextAuth(authOptions);
