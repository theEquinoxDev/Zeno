import NextAuth, { type NextAuthOptions } from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GitHubProvider from "next-auth/providers/github";
import CredentialsProvider from "next-auth/providers/credentials";
import { PrismaAdapter } from "@auth/prisma-adapter";
import type { Adapter } from "next-auth/adapters";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma) as Adapter,

  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
        otp: { label: "Code", type: "text" },
        authType: { label: "AuthType", type: "text" },
      },
      async authorize(credentials) {
        if (!credentials?.email) {
          throw new Error("Email is required.");
        }

        const email = credentials.email.toLowerCase().trim();
        const authType = credentials.authType || (credentials.otp ? "otp" : "password");

        if (authType === "otp") {
          const otp = credentials.otp?.trim();
          if (!otp) {
            throw new Error("Verification code is required.");
          }

          const tokenRecord = await prisma.verificationToken.findFirst({
            where: {
              identifier: `otp:${email}`,
              token: otp,
            },
          });

          if (!tokenRecord || tokenRecord.expires < new Date()) {
            throw new Error("Invalid or expired verification code.");
          }

          await prisma.verificationToken.deleteMany({
            where: { identifier: `otp:${email}` },
          });

          let user = await prisma.user.findUnique({
            where: { email },
          });

          if (!user) {
            user = await prisma.user.create({
              data: {
                email,
                name: email.split("@")[0],
                emailVerified: new Date(),
              },
            });

            await prisma.waitlistEntry.updateMany({
              where: { email, userId: null },
              data: { userId: user.id },
            }).catch(() => {});
          } else if (!user.emailVerified) {
            await prisma.user.update({
              where: { id: user.id },
              data: { emailVerified: new Date() },
            });
          }

          return {
            id: user.id,
            email: user.email,
            name: user.name,
            image: user.image,
            onboardingCompleted: user.onboardingCompleted,
            currentLevel: user.currentLevel,
            selectedStack: user.selectedStack,
          };
        }

        const password = credentials.password;
        if (!password) {
          throw new Error("Password is required.");
        }

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user) {
          throw new Error("No account found with this email.");
        }

        if (!user.passwordHash) {
          throw new Error("This account uses social or OTP login. Sign in with GitHub/Google or request a code.");
        }

        const isValid = await bcrypt.compare(password, user.passwordHash);
        if (!isValid) {
          throw new Error("Invalid email or password.");
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          onboardingCompleted: user.onboardingCompleted,
          currentLevel: user.currentLevel,
          selectedStack: user.selectedStack,
        };
      },
    }),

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
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60,
    updateAge: 24 * 60 * 60,
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.onboardingCompleted = (user as any).onboardingCompleted ?? false;
        token.currentLevel = (user as any).currentLevel ?? "BEGINNER";
        token.selectedStack = (user as any).selectedStack ?? null;
      }
      return token;
    },

    async session({ session, token }) {
      if (session.user && token?.id) {
        session.user.id = token.id as string;
        try {
          const dbUser = await prisma.user.findUnique({
            where: { id: token.id as string },
            select: {
              onboardingCompleted: true,
              currentLevel: true,
              selectedStack: true,
            },
          });
          if (dbUser) {
            session.user.onboardingCompleted = dbUser.onboardingCompleted;
            session.user.currentLevel = dbUser.currentLevel;
            session.user.selectedStack = dbUser.selectedStack;
          } else {
            session.user.onboardingCompleted = (token.onboardingCompleted as boolean) ?? false;
            session.user.currentLevel = (token.currentLevel as any) ?? "BEGINNER";
            session.user.selectedStack = (token.selectedStack as any) ?? null;
          }
        } catch {
          session.user.onboardingCompleted = (token.onboardingCompleted as boolean) ?? false;
          session.user.currentLevel = (token.currentLevel as any) ?? "BEGINNER";
          session.user.selectedStack = (token.selectedStack as any) ?? null;
        }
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

  debug: false,
  secret: process.env.NEXTAUTH_SECRET,
};
