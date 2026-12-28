import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type CardVariant = "default" | "interactive" | "glass";
export type CardAccent = "none" | "purple" | "blue" | "gradient";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  accent?: CardAccent;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: "surface-card",
  interactive: "surface-card-interactive",
  glass: "glass-surface rounded-2xl shadow-card",
};

const ACCENT_LINE_CLASSES: Record<Exclude<CardAccent, "none">, string> = {
  purple: "bg-gradient-to-r from-accent-primary via-accent-secondary/70 to-transparent",
  blue: "bg-gradient-to-r from-accent-secondary via-accent-primary/70 to-transparent",
  gradient: "accent-line",
};

export function Card({
  variant = "default",
  accent = "none",
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        VARIANT_CLASSES[variant],
        accent !== "none" && "group relative overflow-hidden",
        "p-6 sm:p-7",
        className
      )}
      {...props}
    >
      {accent !== "none" ? (
        <div
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80 transition-opacity duration-300 group-hover:opacity-100",
            ACCENT_LINE_CLASSES[accent]
          )}
        />
      ) : null}
      {children}
    </div>
  );
}
