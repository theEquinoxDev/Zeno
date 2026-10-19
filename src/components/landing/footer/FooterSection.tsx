import Link from "next/link";
import Image from "next/image";
import { Logo } from "@/components/layout/Logo";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const primaryLinks: FooterLink[] = [
  { label: "Why this exists", href: "/why" },
  { label: "Founder's note", href: "/note" },
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "X / Twitter", href: "https://x.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com/in/adiiiii7667", external: true },
  { label: "Medium", href: "https://medium.com/@EquinoxDev", external: true },
];

const legalLinks: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

function FooterNavLink({ link }: { link: FooterLink }) {
  const cls = "text-sm text-slate-500 transition-colors hover:text-foreground w-fit";
  return link.external ? (
    <a href={link.href} target="_blank" rel="noreferrer" className={cls}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={cls}>
      {link.label}
    </Link>
  );
}

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 bg-background px-[clamp(28px,6vw,56px)] overflow-hidden">
      <div className="max-w-6xl mx-auto pt-4 pb-10 grid grid-cols-2 gap-y-14 gap-x-8 md:grid-cols-[1fr_1fr_1fr] md:gap-8 md:items-start">
        <div className="flex flex-col gap-6 col-span-2 md:col-span-1">
          <Logo />
          <p className="text-sm leading-relaxed text-slate-500 max-w-[260px]">
            Tutorials teach you to build. Real work demands you navigate systems
            you didn&apos;t write.
          </p>
          <p className="text-[11px] font-mono text-foreground/30 tracking-[0.18em]">
            {year} · Built by Adii.
          </p>
        </div>

        <div className="flex flex-col gap-5 md:pl-6 md:border-l border-foreground/10 col-span-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
            Elsewhere
          </p>
          <nav aria-label="Primary links" className="flex flex-col gap-3">
            {primaryLinks.map((link) => (
              <FooterNavLink key={link.href} link={link} />
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-8 md:pl-6 md:border-l border-foreground/10 col-span-1">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
              Legal
            </p>
            <nav aria-label="Legal links" className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <FooterNavLink key={link.href} link={link} />
              ))}
            </nav>
          </div>

          <div className="border-t border-foreground/[0.07] pt-6">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-foreground/25 mb-4">
              Also from the builder
            </p>
            <a
              href="https://preparchive.in"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-3 w-fit select-none"
            >
              <div className="flex h-7 w-7 shrink-0 overflow-hidden">
                <Image
                  src="/logo.jpeg"
                  alt="PrepArchive logo"
                  width={28}
                  height={28}
                  className="h-full w-full object-cover pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity"
                  draggable={false}
                />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-400 group-hover:text-emerald-500 transition-colors leading-none mb-1">
                  PrepArchive →
                </p>
                <p className="text-[11px] text-slate-600 leading-none">
                  Real interview questions
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <div className="relative max-w-6xl mx-auto mt-8 overflow-hidden pt-4 border-t border-foreground/[0.06]">
        <div
          className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-[75%] max-w-3xl h-36 bg-[radial-gradient(ellipse_at_bottom,rgba(21,104,116,0.35)_0%,rgba(0,54,49,0.12)_45%,transparent_75%)] blur-2xl pointer-events-none"
          aria-hidden="true"
        />
        <p
          className="relative z-10 text-center font-bold leading-none tracking-tighter select-none pointer-events-none bg-gradient-to-b from-foreground/35 via-primary/25 to-foreground/[0.04] bg-clip-text text-transparent translate-y-[28%]"
          style={{
            fontSize: "clamp(80px, 18vw, 220px)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
          aria-hidden="true"
        >
          ZENO
        </p>
      </div>
    </footer>
  );
}
