"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { Badge, ButtonLink } from "@/components/ui";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { EASE_STANDARD } from "@/lib/motion";
import type { ProjectItem } from "@/lib/projects";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const hasLinks = Boolean(project?.githubUrl || project?.liveUrl);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_STANDARD }}
            onClick={(event) => event.stopPropagation()}
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-[0_24px_80px_rgba(0,0,0,0.75)]"
          >
            <div
              aria-hidden="true"
              className="accent-line h-[2px] w-full"
            />

            <div className="flex flex-col gap-5 p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <Badge
                    variant={project.accent}
                    className="w-fit"
                  >
                    {project.category}
                  </Badge>
                  <h3
                    id="project-modal-title"
                    className="text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl"
                  >
                    {project.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close project details"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-border bg-surface-elevated text-muted transition-colors duration-200 hover:border-accent-primary/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <p className="text-[15px] leading-relaxed text-muted sm:text-base">
                {project.description}
              </p>

              <div className="flex flex-col gap-2.5 border-t border-border pt-5">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-subtle">
                  Focus Areas &amp; Technologies
                </span>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Badge key={tag} variant="neutral">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {hasLinks ? (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.liveUrl ? (
                    <ButtonLink href={project.liveUrl} variant="primary" size="sm">
                      Live Preview
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </ButtonLink>
                  ) : null}
                  {project.githubUrl ? (
                    <ButtonLink href={project.githubUrl} variant="secondary" size="sm">
                      <GithubIcon className="h-4 w-4" />
                      Source Code
                    </ButtonLink>
                  ) : null}
                </div>
              ) : (
                <p className="rounded-xl border border-border/80 bg-background/60 px-4 py-3 text-xs text-subtle">
                  Repository and demo links will be added when publicly available.
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
