import Link from "next/link";
import Image from "next/image";

type LogoProps = {
  className?: string;
  size?: number;
  priority?: boolean;
  href?: string;
};

export function Logo({
  className = "",
  size = 32,
  priority = false,
  href = "/",
}: LogoProps) {
  return (
    <Link href={href} className={`inline-flex items-center gap-2.5 select-none w-fit ${className}`}>
      <div 
        className="flex shrink-0 items-center justify-center overflow-hidden rounded-sm"
        style={{ width: size, height: size }}
      >
        <Image
          src="/logo.png"
          alt="Zeno Logo"
          aria-hidden="true"
          width={size}
          height={size}
          className="h-full w-full object-cover pointer-events-none"
          priority={priority}
          draggable={false}
        />
      </div>
      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-foreground pointer-events-none">
        Zeno
      </span>
    </Link>
  );
}
