"use client";

import { useCallback, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { fadeUp, staggerContainer } from "@/lib/motion";
import { scrollToSection } from "@/lib/navigation";
import { PROFILE, type SocialLinkItem } from "@/lib/profile";
import { ProfilePortrait } from "./ProfilePortrait";
import { RotatingDesignation } from "./RotatingDesignation";

function SocialIcon({ id }: { id: SocialLinkItem["id"] }) {
  switch (id) {
    case "github":
      return <GithubIcon className="h-[18px] w-[18px]" />;
    case "linkedin":
      return <LinkedinIcon className="h-[18px] w-[18px]" />;
    case "email":
      return <Mail className="h-[18px] w-[18px]" aria-hidden="true" />;
  }
}

interface HeroSectionProps {
  resumeAvailable?: boolean;
}

export function HeroSection({ resumeAvailable = false }: HeroSectionProps) {
  const handleSectionScroll = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
      if (scrollToSection(sectionId)) {
        event.preventDefault();
      }
    },
    []
  );

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle background grid & ambient glows */}
      <div
        aria-hidden="true"
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-12 left-1/4 h-72 w-72 -translate-x-1/2 rounded-full bg-accent-primary/12 blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/4 bottom-8 h-72 w-72 translate-x-1/2 rounded-full bg-accent-secondary/10 blur-[110px]"
      />

      <div className="container-portfolio relative flex min-h-[calc(100svh-4rem)] flex-col justify-center py-12 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-[1.18fr_0.82fr] lg:gap-14">
          {/* Left Column: Intro, Designation, Actions & Socials */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-start gap-5 sm:gap-6"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 text-sm font-medium tracking-wide text-violet-300 sm:text-base"
            >
              <span
                aria-hidden="true"
                className="accent-line h-[2px] w-7 rounded-full"
              />
              {PROFILE.greeting}
            </motion.p>

            <motion.div variants={fadeUp} className="flex flex-col gap-3">
              <h1
                id="hero-heading"
                className="text-gradient text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.75rem]"
              >
                {PROFILE.fullName}
              </h1>
              <p className="text-sm font-medium text-muted sm:text-[15px]">
                {PROFILE.education}
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="w-full">
              <RotatingDesignation items={PROFILE.designations} />
            </motion.div>

            <motion.p
              variants={fadeUp}
              className="max-w-xl text-base leading-relaxed text-muted sm:text-[17px]"
            >
              {PROFILE.introduction}
            </motion.p>

            {/* Primary & Secondary Action Buttons */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap items-center gap-3 pt-2 sm:gap-3.5"
            >
              <ButtonLink
                href="#projects"
                variant="primary"
                size="md"
                onClick={(event) => handleSectionScroll(event, "projects")}
              >
                View My Projects
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>

              <ButtonLink
                href="#contact"
                variant="secondary"
                size="md"
                onClick={(event) => handleSectionScroll(event, "contact")}
              >
                Contact Me
              </ButtonLink>

              {resumeAvailable ? (
                <ButtonLink
                  href={PROFILE.resumeHref}
                  variant="ghost"
                  size="md"
                  download
                  className="border border-border/80 hover:border-accent-primary/50"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </ButtonLink>
              ) : (
                <Button
                  type="button"
                  variant="ghost"
                  size="md"
                  disabled
                  title="Resume coming soon"
                  aria-label="Download Resume (coming soon)"
                  className="border border-border/80 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume Coming Soon
                </Button>
              )}
            </motion.div>

            {/* Social Links */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-3 pt-1"
              aria-label="Social links"
            >
              {PROFILE.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target={social.external ? "_blank" : undefined}
                  rel={social.external ? "noopener noreferrer" : undefined}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface/80 text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-primary/55 hover:bg-surface-elevated hover:text-white hover:shadow-[0_0_20px_rgba(139,92,246,0.22)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Profile Portrait */}
          <div className="w-full">
            <ProfilePortrait
              src={PROFILE.profileImage.src}
              alt={PROFILE.profileImage.alt}
            />
          </div>
        </div>
      </div>

      <div className="divider-gradient" aria-hidden="true" />
    </section>
  );
}
