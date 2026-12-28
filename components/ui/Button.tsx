import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium rounded-xl transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary disabled:pointer-events-none disabled:opacity-50 cursor-pointer";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[linear-gradient(135deg,#7C3AED_0%,#2563EB_100%)] text-white shadow-[0_0_24px_rgba(139,92,246,0.26)] hover:shadow-[0_0_32px_rgba(59,130,246,0.34)] hover:brightness-110 active:scale-[0.99]",
  secondary:
    "bg-surface border border-border text-foreground hover:bg-surface-elevated hover:border-accent-primary/50 hover:shadow-[0_0_24px_rgba(139,92,246,0.16)] active:scale-[0.99]",
  ghost:
    "bg-transparent text-muted hover:text-foreground hover:bg-surface/80 active:scale-[0.99]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-9.5 px-3.5 text-sm",
  md: "min-h-11 px-5 text-sm sm:text-[15px]",
  lg: "min-h-12 px-6 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}): string {
  return cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className);
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  download,
  ...props
}: ButtonLinkProps) {
  const isExternal = href.startsWith("http") || href.startsWith("mailto:");
  const isNativeAnchor = isExternal || download !== undefined;
  const classes = buttonVariants({ variant, size, className });

  if (isNativeAnchor) {
    return (
      <a
        href={href}
        download={download}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
