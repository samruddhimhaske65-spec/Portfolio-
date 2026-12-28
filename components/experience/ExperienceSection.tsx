"use client";

import { motion } from "framer-motion";
import { Cpu, Lightbulb, Terminal, Users } from "lucide-react";
import { Badge, Card, SectionHeading } from "@/components/ui";
import {
  EXPERIENCE_ACTIVITIES,
  type ActivityIconName,
} from "@/lib/experience";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { cn } from "@/lib/utils";

function ActivityIcon({
  name,
  className,
}: {
  name: ActivityIconName;
  className?: string;
}) {
  switch (name) {
    case "lightbulb":
      return <Lightbulb className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={className} aria-hidden="true" />;
  }
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-accent-primary/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-accent-secondary/8 blur-[110px]"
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
              headingId="experience-heading"
              eyebrow="Hackathons, Workshops & Practice"
              title={
                <>
                  Experience &amp;{" "}
                  <span className="text-gradient">Technical Activities</span>
                </>
              }
              description="Hackathon participation, technical workshops, and hands-on academic project development."
            />
          </motion.div>

          {/* Vertical Timeline */}
          <ol className="relative flex flex-col gap-6 sm:gap-7">
            {/* Vertical purple-to-blue gradient rail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3 bottom-3 left-5 w-[2px] -translate-x-1/2 bg-gradient-to-b from-accent-primary/80 via-accent-secondary/60 to-accent-primary/20 sm:left-6"
            />

            {EXPERIENCE_ACTIVITIES.map((activity) => {
              const isPurple = activity.accent === "purple";

              return (
                <motion.li
                  key={activity.id}
                  variants={fadeUp}
                  className="relative pl-14 sm:pl-20"
                >
                  {/* Timeline Node Icon */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "absolute top-5 left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl border bg-surface-elevated sm:h-12 sm:w-12",
                      isPurple
                        ? "border-accent-primary/50 text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.24)]"
                        : "border-accent-secondary/50 text-blue-300 shadow-[0_0_20px_rgba(59,130,246,0.22)]"
                    )}
                  >
                    <ActivityIcon
                      name={activity.icon}
                      className="h-5 w-5 sm:h-[22px] sm:w-[22px]"
                    />
                  </div>

                  {/* Activity Card */}
                  <Card
                    variant="interactive"
                    accent={activity.accent}
                    className="p-5 sm:p-7"
                  >

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                        {activity.title}
                      </h3>
                      <Badge
                        variant={activity.accent}
                        className="w-fit shrink-0"
                      >
                        {activity.typeLabel}
                      </Badge>
                    </div>

                    <ul className="mt-4 flex flex-col gap-2.5 text-sm leading-relaxed text-muted sm:text-[15px]">
                      {activity.points.map((point) => (
                        <li key={point} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={cn(
                              "mt-2 h-1.5 w-1.5 shrink-0 rounded-full",
                              isPurple
                                ? "bg-accent-primary"
                                : "bg-accent-secondary"
                            )}
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>
      </div>

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
