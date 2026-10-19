import Link from "next/link";
import { ArrowRight } from "lucide-react";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSurface = "light" | "dark";
export type ButtonSize = "sm" | "md" | "lg";

export interface CtaButtonProps {
  href?: string;
  label: string;
  variant?: ButtonVariant;
  surface?: ButtonSurface;
  size?: ButtonSize;
  external?: boolean;
  showArrow?: boolean;
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

const STYLES: Record<ButtonVariant, Record<ButtonSurface, string>> = {
  primary: {
    light:
      "bg-primary text-background hover:bg-primary/90 active:scale-[0.98] shadow-xs",
    dark:
      "bg-primary text-background hover:bg-primary/90 active:scale-[0.98] shadow-xs",
  },
  secondary: {
    light:
      "border border-foreground/20 text-foreground/80 hover:border-foreground/45 hover:text-foreground hover:bg-foreground/[0.03] active:scale-[0.98]",
    dark:
      "border border-background/20 text-background/80 hover:border-background/45 hover:text-background hover:bg-background/[0.03] active:scale-[0.98]",
  },
  outline: {
    light:
      "border border-foreground/15 text-foreground/70 hover:border-primary/50 hover:text-primary hover:bg-primary/[0.04] active:scale-[0.98]",
    dark:
      "border border-background/15 text-background/70 hover:border-primary/50 hover:text-primary hover:bg-primary/[0.04] active:scale-[0.98]",
  },
  ghost: {
    light:
      "text-foreground/70 hover:text-primary hover:bg-primary/[0.05] active:scale-[0.98]",
    dark:
      "text-background/70 hover:text-primary hover:bg-primary/[0.05] active:scale-[0.98]",
  },
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-3.5 py-1.5 text-[9px] tracking-[0.2em]",
  md: "px-5 py-2.5 text-[10px] tracking-[0.22em]",
  lg: "px-6 py-3.5 text-[10px] tracking-[0.24em]",
};

const BASE =
  "group inline-flex items-center justify-center gap-2 font-mono uppercase transition-all duration-200 select-none disabled:opacity-50 disabled:cursor-not-allowed";

export function CtaButton({
  href,
  label,
  variant = "primary",
  surface = "light",
  size = "lg",
  external = false,
  showArrow = true,
  className = "",
  onClick,
  type = "button",
  disabled = false,
}: CtaButtonProps) {
  const cls = `${BASE} ${SIZES[size]} ${STYLES[variant][surface]} ${className}`;

  const content = (
    <>
      <span className="whitespace-nowrap">{label}</span>
      {showArrow && (
        <ArrowRight className="w-3 h-3 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
      )}
    </>
  );

  if (!href) {
    return (
      <button
        type={type}
        disabled={disabled}
        onClick={onClick}
        className={cls}
      >
        {content}
      </button>
    );
  }

  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cls}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}
