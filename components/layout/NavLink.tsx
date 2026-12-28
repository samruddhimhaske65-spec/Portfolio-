"use client";

import type { MouseEvent } from "react";
import { motion } from "framer-motion";
import type { NavItem } from "@/lib/navigation";
import { EASE_STANDARD } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface NavLinkProps {
  item: NavItem;
  isActive: boolean;
  variant: "desktop" | "mobile";
  onSelect: (event: MouseEvent<HTMLAnchorElement>, item: NavItem) => void;
}

export function NavLink({ item, isActive, variant, onSelect }: NavLinkProps) {
  if (variant === "mobile") {
    return (
      <a
        href={item.href}
        onClick={(event) => onSelect(event, item)}
        aria-current={isActive ? "location" : undefined}
        className={cn(
          "group relative flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary",
          isActive
            ? "bg-[linear-gradient(135deg,rgba(139,92,246,0.16)_0%,rgba(59,130,246,0.14)_100%)] text-foreground border border-accent-primary/35"
            : "text-foreground/90 border border-transparent hover:bg-surface-elevated/80 hover:text-white hover:border-border"
        )}
      >
        <span className="transition-colors duration-200 group-hover:text-violet-300">
          {item.label}
        </span>
        <span
          aria-hidden="true"
          className={cn(
            "h-1.5 w-1.5 rounded-full transition-all duration-200",
            isActive
              ? "accent-line scale-100 opacity-100"
              : "bg-accent-secondary/75 scale-0 opacity-0 group-hover:scale-100 group-hover:opacity-100"
          )}
        />
      </a>
    );
  }

  return (
    <a
      href={item.href}
      onClick={(event) => onSelect(event, item)}
      aria-current={isActive ? "location" : undefined}
      className={cn(
        "group relative inline-flex items-center px-3 py-2 text-sm font-medium transition-colors duration-200 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary",
        isActive
          ? "text-white"
          : "text-white/85 hover:text-white"
      )}
    >
      <span className="relative z-10 transition-colors duration-200 group-hover:text-violet-300">
        {item.label}
      </span>

      {/* Subtle hover glow backdrop */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg bg-accent-primary/0 transition-colors duration-200 group-hover:bg-accent-primary/10"
      />

      {/* Active indicator */}
      {isActive ? (
        <motion.span
          layoutId="navbar-active-indicator"
          transition={{ duration: 0.3, ease: EASE_STANDARD }}
          aria-hidden="true"
          className="accent-line absolute inset-x-3 bottom-0.5 h-[2px] rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]"
        />
      ) : (
        <span
          aria-hidden="true"
          className="accent-line pointer-events-none absolute inset-x-3 bottom-0.5 h-[2px] origin-center scale-x-0 rounded-full opacity-0 transition-all duration-200 group-hover:scale-x-100 group-hover:opacity-80"
        />
      )}
    </a>
  );
}
