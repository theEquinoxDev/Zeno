"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { LevelBadge } from "@/components/profile/LevelBadge";

type AppNavProps = {
  user: {
    name?: string | null;
    displayName?: string | null;
    image?: string | null;
    currentLevel?: string;
    githubUsername?: string | null;
  };
};

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/issues", label: "Issues" },
  { href: "/submissions", label: "Submissions" },
];

const MOBILE_LINKS = [
  ...NAV_LINKS,
  { href: "/profile", label: "Profile" },
];

export function AppNav({ user }: AppNavProps) {
  const pathname = usePathname();
  const displayName = user.displayName ?? user.name ?? user.githubUsername ?? "Developer";

  return (
    <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur-md">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-[clamp(20px,5vw,56px)]">
        <div className="shrink-0 flex items-center">
          <Logo href="/dashboard" size={28} priority />
        </div>

        <div className="hidden md:flex items-center gap-2 sm:gap-3">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`font-mono text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "text-primary bg-primary/10 font-semibold shadow-xs"
                    : "text-foreground/65 hover:text-foreground hover:bg-foreground/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          {user.currentLevel && <LevelBadge level={user.currentLevel} />}

          <Link
            href="/profile"
            className="font-mono text-[11px] uppercase tracking-[0.2em] px-3.5 py-1.5 rounded-full text-foreground/75 hover:text-foreground hover:bg-foreground/5 transition-all duration-200 truncate max-w-[140px]"
          >
            {displayName}
          </Link>

          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/login" })}
            title="Sign out"
            className="p-1.5 text-foreground/45 hover:text-foreground hover:bg-foreground/5 rounded-full transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </nav>

      <div className="md:hidden flex border-t border-foreground/5 px-4 py-2 justify-around bg-background/90">
        {MOBILE_LINKS.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/dashboard" && pathname.startsWith(link.href));
          return (
            <Link
              key={link.href}
              href={link.href}
              className={`font-mono text-[10px] uppercase tracking-[0.18em] px-3 py-1 rounded-full transition-colors ${
                isActive
                  ? "text-primary bg-primary/10 font-semibold"
                  : "text-foreground/60"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}
