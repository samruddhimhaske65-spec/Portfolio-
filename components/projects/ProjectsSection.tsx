"use client";

import { useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  AudioWaveform,
  BatteryCharging,
  CircuitBoard,
  Cpu,
  Eye,
  Sun,
  Wifi,
} from "lucide-react";
import { Badge, Button, Card, SectionHeading } from "@/components/ui";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { PROJECTS, type ProjectItem, type ProjectVisual } from "@/lib/projects";
import { cn } from "@/lib/utils";
import { ProjectModal } from "./ProjectModal";

function ProjectBanner({
  visual,
  accent,
}: {
  visual: ProjectVisual;
  accent: ProjectItem["accent"];
}) {
  const isPurple = accent === "purple";

  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative flex h-40 w-full items-center justify-center overflow-hidden rounded-xl border border-border/80 bg-background/85 sm:h-44",
        isPurple
          ? "bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(139,92,246,0.2),rgba(8,10,18,0.95))]"
          : "bg-[radial-gradient(ellipse_70%_70%_at_50%_50%,rgba(59,130,246,0.2),rgba(8,10,18,0.95))]"
      )}
    >
      {/* Subtle technical grid */}
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

      {/* Decorative corner dots */}
      <span
        className={cn(
          "absolute top-3 left-3 h-1.5 w-1.5 rounded-full opacity-70",
          isPurple ? "bg-accent-primary" : "bg-accent-secondary"
        )}
      />
      <span
        className={cn(
          "absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full opacity-70",
          isPurple ? "bg-accent-secondary" : "bg-accent-primary"
        )}
      />

      {/* Theme-specific minimal visual */}
      {visual === "voice" ? (
        <div className="relative flex items-center gap-3.5">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-primary/40 bg-surface/90 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.24)] transition-transform duration-300 group-hover:scale-105">
            <AudioWaveform className="h-7 w-7" />
          </div>
          <div className="flex items-end gap-1.5 h-10">
            {[16, 28, 38, 22, 34, 18].map((height, i) => (
              <span
                key={i}
                style={{ height: `${height}px` }}
                className="w-1.5 rounded-full bg-gradient-to-t from-accent-primary/50 to-accent-secondary/80 transition-transform duration-300 group-hover:scale-y-110"
              />
            ))}
          </div>
        </div>
      ) : null}

      {visual === "circuit" ? (
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-secondary/40 bg-surface/90 text-blue-300 shadow-[0_0_24px_rgba(59,130,246,0.24)] transition-transform duration-300 group-hover:scale-105">
            <CircuitBoard className="h-7 w-7" />
          </div>
          <span className="h-[2px] w-8 bg-gradient-to-r from-accent-secondary to-accent-primary opacity-70" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-primary/40 bg-surface/90 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.2)] transition-transform duration-300 group-hover:scale-105">
            <Eye className="h-7 w-7" />
          </div>
        </div>
      ) : null}

      {visual === "solar" ? (
        <div className="relative flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-primary/40 bg-surface/90 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.24)] transition-transform duration-300 group-hover:scale-105">
            <Sun className="h-7 w-7" />
          </div>
          <span className="h-[2px] w-8 bg-gradient-to-r from-accent-primary to-accent-secondary opacity-70" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-secondary/40 bg-surface/90 text-blue-300 shadow-[0_0_24px_rgba(59,130,246,0.2)] transition-transform duration-300 group-hover:scale-105">
            <BatteryCharging className="h-7 w-7" />
          </div>
        </div>
      ) : null}

      {visual === "crane" ? (
        <div className="relative flex items-center gap-4">
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-secondary/40 bg-surface/90 text-blue-300 shadow-[0_0_24px_rgba(59,130,246,0.24)] transition-transform duration-300 group-hover:scale-105">
            <Wifi className="h-7 w-7" />
          </div>
          <span className="h-[2px] w-8 border-t-2 border-dashed border-accent-secondary/60" />
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-primary/40 bg-surface/90 text-violet-300 shadow-[0_0_24px_rgba(139,92,246,0.2)] transition-transform duration-300 group-hover:scale-105">
            <Cpu className="h-7 w-7" />
          </div>
        </div>
      ) : null}
    </div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenDetails = useCallback(
    (project: ProjectItem, button: HTMLButtonElement) => {
      triggerRef.current = button;
      setSelectedProject(project);
    },
    []
  );

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null);
    triggerRef.current?.focus();
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 left-0 h-72 w-72 -translate-x-1/3 rounded-full bg-accent-primary/8 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-20 h-72 w-72 translate-x-1/3 rounded-full bg-accent-secondary/8 blur-[120px]"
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
              headingId="projects-heading"
              eyebrow="Selected Work"
              title={
                <>
                  Featured <span className="text-gradient">Projects</span>
                </>
              }
              description="Academic and technical projects spanning artificial intelligence, accessibility, IoT monitoring, and embedded control systems."
            />
          </motion.div>

          {/* Responsive 2x2 Project Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-7">
            {PROJECTS.map((project) => {
              return (
                <motion.article
                  key={project.id}
                  variants={fadeUp}
                  className="h-full"
                >
                  <Card
                    variant="interactive"
                    accent={project.accent}
                    className="flex h-full flex-col gap-5 p-5 sm:p-6"
                  >

                    {/* Custom subtle visual preview banner */}
                    <ProjectBanner
                      visual={project.visual}
                      accent={project.accent}
                    />

                    {/* Project metadata & copy */}
                    <div className="flex flex-1 flex-col gap-3">
                      <Badge
                        variant={project.accent}
                        className="w-fit text-[11px] tracking-wide"
                      >
                        {project.category}
                      </Badge>

                      <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
                        {project.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted sm:text-[15px]">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags & Action Row */}
                    <div className="mt-auto flex flex-col gap-4 border-t border-border/80 pt-4">
                      <ul
                        aria-label={`${project.title} tags`}
                        className="flex min-h-[2rem] flex-wrap content-start gap-2"
                      >
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <span className="inline-flex items-center rounded-lg border border-border bg-background/70 px-2.5 py-1 text-xs font-medium text-muted">
                              {tag}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex items-center justify-between pt-1">
                        <Button
                          variant="secondary"
                          size="sm"
                          onClick={(event) =>
                            handleOpenDetails(project, event.currentTarget)
                          }
                          aria-label={`View details for ${project.title}`}
                        >
                          View Details
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={handleCloseDetails}
      />

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
