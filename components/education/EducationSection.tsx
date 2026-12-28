"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Building2,
  Calendar,
  GraduationCap,
  Landmark,
} from "lucide-react";
import { Badge, Card, SectionHeading } from "@/components/ui";
import { EDUCATION_ENTRIES } from "@/lib/education";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-accent-primary/8 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-16 h-64 w-64 translate-x-1/3 rounded-full bg-accent-secondary/8 blur-[110px]"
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
              headingId="education-heading"
              eyebrow="Academic Background"
              title={<span className="text-gradient">Education</span>}
            />
          </motion.div>

          {/* Modern Timeline Layout */}
          <ol className="relative flex flex-col gap-8">
            {/* Vertical purple-to-blue gradient rail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-5 w-[2px] -translate-x-1/2 bg-gradient-to-b from-accent-primary/80 via-accent-secondary/50 to-transparent sm:left-6"
            />

            {EDUCATION_ENTRIES.map((entry) => (
              <motion.li
                key={entry.id}
                variants={fadeUp}
                className="relative pl-14 sm:pl-20"
              >
                {/* Timeline node icon */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-0 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/50 bg-surface-elevated text-violet-300 shadow-[0_0_22px_rgba(139,92,246,0.28)] sm:h-12 sm:w-12"
                >
                  <GraduationCap className="h-5 w-5 sm:h-6 sm:w-6" />
                </div>

                {/* Education Card */}
                <Card
                  variant="interactive"
                  accent="gradient"
                  className="p-6 sm:p-8"
                >

                  <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                    <div className="flex flex-col gap-1.5">
                      <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                        {entry.degree}
                      </h3>
                      <p className="text-base font-medium text-violet-300 sm:text-[17px]">
                        {entry.branch}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <Badge variant="purple">
                        <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                        {entry.status}
                      </Badge>
                      <Badge variant="blue" className="font-mono">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        Expected {entry.expectedGraduation}
                      </Badge>
                    </div>
                  </div>

                  <dl className="mt-6 grid grid-cols-1 gap-5 border-t border-border pt-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-secondary transition-colors duration-200 group-hover:border-accent-secondary/40">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                          College
                        </dt>
                        <dd className="text-sm font-medium text-foreground/95 leading-snug sm:text-[15px]">
                          {entry.college}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-accent-primary transition-colors duration-200 group-hover:border-accent-primary/40">
                        <Landmark className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col gap-0.5">
                        <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                          University
                        </dt>
                        <dd className="text-sm font-medium text-foreground/95 leading-snug sm:text-[15px]">
                          {entry.university}
                        </dd>
                      </div>
                    </div>
                  </dl>
                </Card>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
