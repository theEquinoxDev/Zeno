import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { ArrowLeft } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { Logo } from "@/components/layout/Logo";
import { AuthCard } from "@/components/auth/AuthCard";
import { AuthBackground } from "@/components/auth/AuthBackground";

export const metadata: Metadata = {
  title: "Login | Zeno",
  description: "Sign in to Zeno to simulate real codebase work and track your progress.",
};

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  if (session?.user?.id) {
    redirect("/dashboard");
  }

  return (
    <div className="h-screen max-h-screen overflow-hidden flex flex-col justify-between relative bg-background text-foreground selection:bg-primary selection:text-background">
      <AuthBackground />

      <header className="relative z-10 flex-none px-6 sm:px-10 py-3.5 flex items-center justify-between border-b border-foreground/10 bg-background/80 backdrop-blur-md">
        <Logo />

        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-foreground/60 hover:text-foreground transition-colors group"
        >
          <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 text-foreground/60" />
          <span>Return to site</span>
        </Link>
      </header>

      <main className="relative z-10 flex-1 flex items-center justify-center px-4 py-2 min-h-0">
        <div className="w-full max-w-[400px]">
          <AuthCard />
        </div>
      </main>

      <footer className="relative z-10 flex-none py-2.5 px-6 sm:px-10 border-t border-foreground/10 bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between text-[11px] text-foreground/50 font-mono">
          <span>&copy; {new Date().getFullYear()} Zeno</span>
          <div className="flex items-center gap-4 text-[10px] uppercase tracking-wider">
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/contact"
              className="hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
