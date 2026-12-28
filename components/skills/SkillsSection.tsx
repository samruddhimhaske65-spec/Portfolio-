"use client";

import { motion } from "framer-motion";
import {
  Activity,
  Atom,
  Braces,
  CircuitBoard,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Flame,
  GitBranch,
  Globe,
  Laptop,
  Layers,
  Microchip,
  Palette,
  Radio,
  Server,
  Sparkles,
  Terminal,
  Wind,
  Wrench,
  Zap,
} from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { SKILL_CATEGORIES, type SkillIconName } from "@/lib/skills";
import { cn } from "@/lib/utils";

function SkillIcon({
  name,
  className,
}: {
  name: SkillIconName;
  className?: string;
}) {
  const iconClass = cn("shrink-0", className);

  switch (name) {
    case "code":
      return <Code2 className={iconClass} aria-hidden="true" />;
    case "terminal":
      return <Terminal className={iconClass} aria-hidden="true" />;
    case "braces":
      return <Braces className={iconClass} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={iconClass} aria-hidden="true" />;
    case "file-code":
      return <FileCode2 className={iconClass} aria-hidden="true" />;
    case "globe":
      return <Globe className={iconClass} aria-hidden="true" />;
    case "palette":
      return <Palette className={iconClass} aria-hidden="true" />;
    case "atom":
      return <Atom className={iconClass} aria-hidden="true" />;
    case "layers":
      return <Layers className={iconClass} aria-hidden="true" />;
    case "server":
      return <Server className={iconClass} aria-hidden="true" />;
    case "wind":
      return <Wind className={iconClass} aria-hidden="true" />;
    case "database":
      return <Database className={iconClass} aria-hidden="true" />;
    case "flame":
      return <Flame className={iconClass} aria-hidden="true" />;
    case "zap":
      return <Zap className={iconClass} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={iconClass} aria-hidden="true" />;
    case "circuit":
      return <CircuitBoard className={iconClass} aria-hidden="true" />;
    case "microchip":
      return <Microchip className={iconClass} aria-hidden="true" />;
    case "radio":
      return <Radio className={iconClass} aria-hidden="true" />;
    case "git-branch":
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case "github":
      return <GithubIcon className={iconClass} />;
    case "laptop":
      return <Laptop className={iconClass} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case "activity":
      return <Activity className={iconClass} aria-hidden="true" />;
    case "wrench":
      return <Wrench className={iconClass} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const isFiveCategories = SKILL_CATEGORIES.length === 5;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-accent-primary/8 blur-[120px]"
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
          <motion.div variants={fadeUp}>
            <SectionHeading
              headingId="skills-heading"
              eyebrow="Toolkit & Technologies"
              title={
                <>
                  Technical <span className="text-gradient">Skills</span>
                </>
              }
              description="Languages, frameworks, platforms, hardware ecosystems, and tools I work with across software and embedded projects."
            />
          </motion.div>

          {/* Responsive Category Grid (balanced 3 + 2 on desktop for 5 categories) */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-6 lg:gap-6">
            {SKILL_CATEGORIES.map((category, index) => {
              const isPurple = category.accent === "purple";
              const desktopSpanClass = isFiveCategories
                ? index < 3
                  ? "lg:col-span-2"
                  : "lg:col-span-3"
                : "lg:col-span-2";

              return (
                <motion.div
                  key={category.id}
                  variants={fadeUp}
                  className={cn(
                    "h-full",
                    isFiveCategories && index === 4 && "sm:col-span-2",
                    desktopSpanClass
                  )}
                >
                  <Card
                    variant="interactive"
                    accent={category.accent}
                    className="flex h-full flex-col gap-5 p-6"
                  >

                    {/* Category Header */}
                    <div className="flex items-center gap-3.5">
                      <span
                        className={cn(
                          "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors duration-200",
                          isPurple
                            ? "border-accent-primary/35 bg-accent-primary/12 text-violet-300 group-hover:border-accent-primary/60"
                            : "border-accent-secondary/35 bg-accent-secondary/12 text-blue-300 group-hover:border-accent-secondary/60"
                        )}
                      >
                        <SkillIcon name={category.icon} className="h-5 w-5" />
                      </span>
                      <h3 className="text-base font-semibold tracking-tight text-foreground sm:text-[17px]">
                        {category.title}
                      </h3>
                    </div>

                    {/* Technology List */}
                    <ul
                      aria-label={`${category.title} technologies`}
                      className="flex flex-wrap gap-2.5"
                    >
                      {category.skills.map((skill) => (
                        <li key={skill.name}>
                          <span
                            className={cn(
                              "inline-flex items-center gap-2 rounded-xl border border-border bg-background/70 px-3 py-2 text-sm font-medium text-foreground/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-surface-elevated hover:text-white",
                              isPurple
                                ? "hover:border-accent-primary/50 hover:shadow-[0_0_16px_rgba(139,92,246,0.16)]"
                                : "hover:border-accent-secondary/50 hover:shadow-[0_0_16px_rgba(59,130,246,0.16)]"
                            )}
                          >
                            <SkillIcon
                              name={skill.icon}
                              className={cn(
                                "h-4 w-4",
                                isPurple
                                  ? "text-violet-300/90"
                                  : "text-blue-300/90"
                              )}
                            />
                            <span>{skill.name}</span>
                          </span>
                        </li>
                      ))}
                    </ul>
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
