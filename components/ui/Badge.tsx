import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant = "neutral" | "blue" | "purple" | "gradient";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-surface-elevated border-border text-muted",
  blue: "bg-accent-secondary/10 border-accent-secondary/35 text-blue-300",
  purple: "bg-accent-primary/10 border-accent-primary/35 text-violet-300",
  gradient:
    "bg-[linear-gradient(135deg,rgba(139,92,246,0.16)_0%,rgba(59,130,246,0.14)_100%)] border-accent-primary/35 text-foreground",
};

export function Badge({
  variant = "neutral",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide",
        VARIANT_CLASSES[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
