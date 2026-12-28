"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Calendar,
  Code2,
  Compass,
  Cpu,
  GraduationCap,
  Landmark,
  Lightbulb,
  Sparkles,
  Terminal,
  Wifi,
} from "lucide-react";
import { Badge, Card, SectionHeading } from "@/components/ui";
import { ABOUT_DATA, type FocusHighlight, type InterestArea } from "@/lib/about";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

function InterestIcon({ id }: { id: InterestArea["id"] }) {
  switch (id) {
    case "fullstack":
      return <Code2 className="h-3.5 w-3.5" aria-hidden="true" />;
    case "ai":
      return <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />;
    case "iot":
      return <Wifi className="h-3.5 w-3.5" aria-hidden="true" />;
    case "embedded":
      return <Cpu className="h-3.5 w-3.5" aria-hidden="true" />;
  }
}

function HighlightIcon({ id }: { id: FocusHighlight["id"] }) {
  switch (id) {
    case "projects":
      return <Terminal className="h-4 w-4 text-accent-primary" aria-hidden="true" />;
    case "problem-solving":
      return <Lightbulb className="h-4 w-4 text-accent-secondary" aria-hidden="true" />;
    case "learning":
      return <Compass className="h-4 w-4 text-accent-primary" aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { education, interests, highlights } = ABOUT_DATA;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-accent-primary/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-accent-secondary/8 blur-[110px]"
      />

      <div className="container-portfolio section-padding relative">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-12 lg:gap-14"
        >
          {/* Heading */}
          <motion.div variants={fadeUp}>
            <SectionHeading
              headingId="about-heading"
              eyebrow="Introduction"
              title={
                <>
                  About <span className="text-gradient">Me</span>
                </>
              }
            />
          </motion.div>

          {/* Two-Column Content Grid */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 items-start">
            {/* Left Column: Narrative & Core Interest Tags */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-col gap-5 text-base leading-[1.75] text-muted sm:text-[17px]">
                <p>
                  I am a{" "}
                  <span className="font-medium text-foreground">
                    third-year Electronics and Telecommunication Engineering
                    student
                  </span>{" "}
                  with a growing interest in{" "}
                  <span className="text-gradient font-medium">
                    software development
                  </span>{" "}
                  and emerging technologies.
                </p>

                <p>
                  I enjoy exploring different areas of technology, particularly{" "}
                  <span className="font-medium text-violet-300">
                    full-stack web development
                  </span>
                  ,{" "}
                  <span className="font-medium text-blue-300">
                    artificial intelligence
                  </span>
                  ,{" "}
                  <span className="font-medium text-violet-300">IoT</span> and{" "}
                  <span className="font-medium text-blue-300">
                    embedded systems
                  </span>
                  .
                </p>

                <p>
                  Through academic projects, hackathons and technical activities,
                  I am continuously developing my problem-solving and programming
                  skills. I like turning ideas into practical projects and
                  learning new technologies through{" "}
                  <span className="font-medium text-foreground">
                    hands-on implementation
                  </span>
                  .
                </p>

                <p>
                  My goal is to build{" "}
                  <span className="text-gradient font-medium">
                    useful technology solutions
                  </span>{" "}
                  while continuously improving my technical knowledge.
                </p>
              </div>

              {/* Interest Badges */}
              <div className="flex flex-wrap gap-2.5 pt-2" aria-label="Areas of interest">
                {interests.map((interest) => (
                  <Badge
                    key={interest.id}
                    variant={interest.accent}
                    className="px-3.5 py-1.5 text-[13px]"
                  >
                    <InterestIcon id={interest.id} />
                    {interest.label}
                  </Badge>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Education Card */}
            <motion.div variants={fadeUp}>
              <Card
                variant="interactive"
                accent="gradient"
                className="p-6 sm:p-7"
              >

                <div className="flex items-start gap-4">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-primary/35 bg-accent-primary/12 text-violet-300">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col gap-1">
                    <span className="text-xs font-semibold uppercase tracking-[0.14em] text-accent-primary">
                      Education
                    </span>
                    <h3 className="text-lg font-semibold leading-snug text-foreground">
                      {education.degree}
                    </h3>
                    <p className="text-sm text-muted">{education.year}</p>
                  </div>
                </div>

                <dl className="mt-6 flex flex-col gap-4 border-t border-border pt-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Building2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                        College
                      </dt>
                      <dd className="text-foreground/95 leading-snug">
                        {education.college}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Landmark
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-primary"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                        University
                      </dt>
                      <dd className="text-foreground/95 leading-snug">
                        {education.university}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Calendar
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5">
                      <dt className="text-xs font-medium uppercase tracking-wider text-subtle">
                        Graduation Year
                      </dt>
                      <dd className="font-mono text-foreground/95">
                        {education.graduationYear}
                      </dd>
                    </div>
                  </div>
                </dl>
              </Card>
            </motion.div>
          </div>

          {/* Learning & Development Highlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map((item) => (
              <motion.div key={item.id} variants={fadeUp} className="h-full">
                <Card
                  variant="interactive"
                  className="flex h-full flex-col gap-3 p-5 sm:p-6"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface-elevated">
                    <HighlightIcon id={item.id} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-foreground">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
