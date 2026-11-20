"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { CtaButton } from "@/components/ui/CtaButton";

interface HeroNavProps {
  totalPeople: number;
}

const navLinks = [
  { href: "/#platform", label: "Product", id: "platform" },
  { href: "/#how-it-works", label: "How it Works", id: "how-it-works" },
  { href: "/#pricing", label: "Pricing", id: "pricing" },
  { href: "/#faq", label: "FAQs", id: "faq" },
];

export function HeroNav({ totalPeople }: HeroNavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const formattedCount = new Intl.NumberFormat("en-US").format(totalPeople);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 40;
      setIsScrolled(scrolled);

      const scrollPos = window.scrollY + 260;
      let current = "";
      for (const item of navLinks) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            current = item.id;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="h-[76px] sm:h-[92px] w-full shrink-0" aria-hidden="true" />
      <header
        className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isScrolled ? "pt-3 sm:pt-4 px-4" : "pt-4 sm:pt-6 px-[clamp(20px,5vw,56px)]"
        }`}
      >
        <nav
          className={`pointer-events-auto mx-auto flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isScrolled
              ? "w-full max-w-2xl lg:max-w-3xl rounded-full border border-foreground/15 bg-background/85 backdrop-blur-xl shadow-[0_16px_36px_rgba(0,54,49,0.09),0_1px_2px_rgba(0,54,49,0.05)] px-4 sm:px-6 py-2"
              : "w-full max-w-7xl rounded-none border border-transparent bg-transparent shadow-none px-0 py-2"
          }`}
        >
          <div className="shrink-0 flex items-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <Logo size={28} priority />
          </div>

          <div
            className={`items-center gap-2 sm:gap-3 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isScrolled
                ? "hidden md:flex opacity-100 translate-y-0"
                : "hidden md:flex opacity-80 translate-y-0"
            }`}
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <Link
                  key={link.id}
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
            <CtaButton
              href="/login"
              label="Sign in"
              variant="ghost"
              size="sm"
              showArrow={false}
              className="hidden sm:inline-flex"
            />

            <CtaButton
              href="/login"
              label="Get started"
              variant="primary"
              size="sm"
              showArrow={false}
            />

            <div
              className={`pointer-events-none text-right font-mono text-[10px] uppercase tracking-[0.22em] text-primary transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isScrolled
                  ? "max-w-0 opacity-0 overflow-hidden scale-95 ml-0"
                  : "max-w-[180px] opacity-100 scale-100 ml-2"
              }`}
            >
              <div className="whitespace-nowrap">{formattedCount} joined</div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
}
