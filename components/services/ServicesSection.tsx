"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Sparkles, Wifi } from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { AREAS_OF_INTEREST, type InterestIconName } from "@/lib/services";
import { cn } from "@/lib/utils";

function AreaIcon({
  name,
  className,
}: {
  name: InterestIconName;
  className?: string;
}) {
  switch (name) {
    case "code":
      return <Code2 className={className} aria-hidden="true" />;
    case "wifi":
      return <Wifi className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-accent-primary/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-72 w-72 translate-x-1/3 rounded-full bg-accent-secondary/8 blur-[120px]"
      />

      <div className="container-portfolio section-padding relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-12 lg:gap-14"
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              headingId="services-heading"
              eyebrow="Technical Focus"
              title={
                <>
                  Areas of <span className="text-gradient">Interest</span>
                </>
              }
              description="Core technical domains and development areas I am actively exploring and building my skills around."
            />
          </motion.div>

          {/* Responsive 2x2 Card Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6">
            {AREAS_OF_INTEREST.map((area) => {
              const isPurple = area.accent === "purple";

              return (
                <motion.div key={area.id} variants={fadeUp} className="h-full">
                  <Card
                    variant="interactive"
                    accent={area.accent}
                    className="flex h-full flex-col gap-5 p-6 sm:p-7"
                  >

                    {/* Subtle corner glow on hover */}
                    <div
                      aria-hidden="true"
                      className={cn(
                        "pointer-events-none absolute -top-12 -right-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100",
                        isPurple ? "bg-accent-primary/18" : "bg-accent-secondary/18"
                      )}
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      <span
                        className={cn(
                          "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all duration-200 group-hover:scale-105",
                          isPurple
                            ? "border-accent-primary/35 bg-accent-primary/12 text-violet-300 group-hover:border-accent-primary/60 group-hover:shadow-[0_0_20px_rgba(139,92,246,0.22)]"
                            : "border-accent-secondary/35 bg-accent-secondary/12 text-blue-300 group-hover:border-accent-secondary/60 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.22)]"
                        )}
                      >
                        <AreaIcon name={area.icon} className="h-5 w-5" />
                      </span>

                      <span className="font-mono text-xs font-medium tracking-wider text-subtle">
                        {area.index}
                      </span>
                    </div>

                    <div className="relative flex flex-col gap-2.5">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                        {area.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                        {area.description}
                      </p>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
