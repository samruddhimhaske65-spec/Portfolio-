"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE_STANDARD } from "@/lib/motion";

interface RotatingDesignationProps {
  items: readonly string[];
  intervalMs?: number;
}

export function RotatingDesignation({
  items,
  intervalMs = 2800,
}: RotatingDesignationProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion || items.length <= 1) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % items.length);
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [intervalMs, items.length, prefersReducedMotion]);

  const currentRole = items[activeIndex] ?? items[0] ?? "";

  return (
    <div className="flex items-center gap-3 min-h-[2.75rem]">
      <span
        aria-hidden="true"
        className="accent-line h-5 w-[3px] shrink-0 rounded-full sm:h-6"
      />
      <span className="sr-only">{items.join(", ")}</span>
      <div
        aria-hidden="true"
        className="relative min-w-0 overflow-hidden py-0.5 text-lg font-medium leading-snug tracking-tight sm:text-2xl lg:text-[26px]"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={currentRole}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: EASE_STANDARD }}
            className="inline-block text-foreground/95 sm:whitespace-nowrap"
          >
            {currentRole}
          </motion.span>
        </AnimatePresence>
      </div>
    </div>
  );
}
