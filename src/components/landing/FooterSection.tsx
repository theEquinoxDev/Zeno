import Link from "next/link";
import Image from "next/image";

type FooterLink = {
  label: string;
  href: string;
};

const primaryLinks: FooterLink[] = [
  { label: "Why this exists", href: "/why" },
  { label: "GitHub ->", href: "https://github.com" },
  { label: "X ->", href: "https://x.com" },
  { label: "Linkedin ->", href: "https://linkedin.com/in/adiiiii7667" },
  {label: "Medium ->", href: "https://medium.com/@EquinoxDev"},
];

const secondaryLinks: FooterLink[] = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Contact", href: "/contact" },
  { label: "Blog", href: "/blog" },
];

const isExternal = (href: string) => href.startsWith("http");

export function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-20 border-t border-foreground/10 bg-background px-[clamp(28px,6vw,56px)] py-20 md:py-28">
      <div className="max-w-6xl mx-auto grid gap-14 md:gap-20 md:grid-cols-[minmax(0,1.45fr)_minmax(0,0.75fr)] md:items-start">
        <div className="space-y-7">
          <Link
            href="/"
            className="text-xs uppercase tracking-[0.28em] text-emerald-500"
          >
            Zeno
          </Link>
          <p className="text-lg md:text-xl leading-relaxed text-slate-600 max-w-2xl">
            Somewhere between tutorials and open source, there is a gap most
            people quietly struggle with.
          </p>
          <div className="space-y-2">
            <p className="text-xs text-emerald-500">{year} · Built by Adii.</p>
          </div>
        </div>

        <div className="md:pl-10 md:pt-6">
          <div className="md:border-l border-foreground/10 md:pl-6">
            <p className="text-[11px] uppercase tracking-[0.24em] text-emerald-500">
              Elsewhere
            </p>

            <div className="mt-4 grid grid-cols-2 gap-8">
              <nav
                aria-label="Primary"
                className="flex flex-col gap-3 text-sm text-slate-500"
              >
                {primaryLinks.map((link) =>
                  isExternal(link.href) ? (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="transition-colors hover:text-emerald-500"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="transition-colors hover:text-emerald-500"
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </nav>

              <nav
                aria-label="Secondary"
                className="flex flex-col items-end gap-2 text-right text-xs text-slate-500 sm:items-start sm:text-left"
              >
                {secondaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <div className="mt-10 pt-8 border-t border-foreground/[0.07]">
              <p className="text-[11px] uppercase tracking-[0.24em] text-foreground/30 mb-4">
                Also from the builder
              </p>
              <a
                href="https://preparchive.in"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 w-fit"
              >
                <Image
                  src="/logo.jpeg"
                  alt="PrepArchive logo"
                  width={28}
                  height={28}
                  className="rounded-md object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                />
                <div>
                  <p className="text-sm font-medium text-slate-400 group-hover:text-emerald-500 transition-colors leading-none mb-0.5">
                    PrepArchive →
                  </p>
                  <p className="text-[11px] text-slate-600 leading-none">
                    Real interview questions from real candidates
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
