"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { EASE_STANDARD } from "@/lib/motion";

interface ProfilePortraitProps {
  src: string;
  alt: string;
}

export function ProfilePortrait({ src, alt }: ProfilePortraitProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE_STANDARD }}
      className="relative mx-auto w-full max-w-[260px] sm:max-w-[300px] md:max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[370px]"
    >
      {/* Subtle purple & blue ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-8 -left-8 h-48 w-48 rounded-full bg-accent-primary/24 blur-3xl sm:h-56 sm:w-56"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -bottom-8 h-48 w-48 rounded-full bg-accent-secondary/22 blur-3xl sm:h-56 sm:w-56"
      />

      {/* Decorative offset frame line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 translate-x-2 translate-y-2 rounded-3xl border border-accent-primary/25 sm:translate-x-3 sm:translate-y-3"
      />

      {/* Gradient hairline border + portrait container */}
      <div className="relative rounded-3xl bg-[linear-gradient(135deg,rgba(139,92,246,0.6)_0%,rgba(37,43,59,0.85)_48%,rgba(59,130,246,0.55)_100%)] p-[1.5px] shadow-[0_24px_64px_-20px_rgba(0,0,0,0.75)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(1.5rem-1.5px)] bg-surface">
          <Image
            src={src}
            alt={alt}
            fill
            priority
            sizes="(max-width: 640px) 260px, (max-width: 768px) 300px, (max-width: 1024px) 330px, 370px"
            className="object-cover object-[50%_26%] transition-transform duration-500 ease-out hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent"
          />
        </div>
      </div>
    </motion.div>
  );
}
