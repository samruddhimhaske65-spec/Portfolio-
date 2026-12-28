import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  headingId?: string;
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  headingId,
  className,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <header
      className={cn(
        "flex flex-col gap-3",
        isCentered ? "items-center text-center mx-auto max-w-2xl" : "max-w-2xl",
        className
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-primary",
            isCentered && "justify-center"
          )}
        >
          <span className="accent-line h-[2px] w-6 rounded-full" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
      ) : null}

      <h2
        id={headingId}
        className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl"
      >
        {title}
      </h2>

      {description ? (
        <p className="text-base leading-relaxed text-muted sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </header>
  );
}
