import Link from "next/link";
import Image from "next/image";

type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

const primaryLinks: FooterLink[] = [
  { label: "Why this exists", href: "/why" },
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

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-foreground/10 bg-background px-[clamp(28px,6vw,56px)] py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid grid-cols-1 gap-14 md:grid-cols-[1fr_1fr_1fr] md:gap-8 md:items-start">

        {/* Left — Brand */}
        <div className="flex flex-col gap-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 select-none w-fit"
          >
            <div className="flex h-8 w-8 shrink-0 overflow-hidden rounded-sm">
              <Image
                src="/logo.png"
                alt=""
                aria-hidden="true"
                width={32}
                height={32}
                className="h-full w-full object-cover pointer-events-none"
                draggable={false}
              />
            </div>
            <span className="font-mono text-[11px] font-bold tracking-[0.28em] uppercase text-foreground pointer-events-none">
              Zeno
            </span>
          </Link>

          <p className="text-sm leading-relaxed text-slate-500 max-w-[260px]">
            Tutorials teach you to build. Real work demands you navigate systems
            you didn&apos;t write.
          </p>

          <p className="text-[11px] font-mono text-foreground/30 tracking-[0.18em]">
            {year} · Built by Adii.
          </p>
        </div>

        {/* Middle — Elsewhere */}
        <div className="flex flex-col gap-5 md:pl-6 md:border-l border-foreground/10">
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
            Elsewhere
          </p>
          <nav aria-label="Primary links" className="flex flex-col gap-3">
            {primaryLinks.map((link) =>
              link.external ? (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sm text-slate-500 transition-colors hover:text-foreground w-fit"
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-foreground w-fit"
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>
        </div>

        {/* Right — Legal + PrepArchive */}
        <div className="flex flex-col gap-8 md:pl-6 md:border-l border-foreground/10">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-primary/60">
              Legal
            </p>
            <nav aria-label="Legal links" className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-slate-500 transition-colors hover:text-foreground w-fit"
                >
                  {link.label}
                </Link>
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
              <div className="flex h-7 w-7 shrink-0 overflow-hidden rounded-sm">
                <Image
                  src="/logo.png"
                  alt=""
                  aria-hidden="true"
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
    </footer>
  );
}
