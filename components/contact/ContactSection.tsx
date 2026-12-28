"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { Card, SectionHeading } from "@/components/ui";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";
import { PROFILE } from "@/lib/profile";
import { ContactForm } from "./ContactForm";

const EMAIL_ADDRESS =
  PROFILE.socials
    .find((item) => item.id === "email")
    ?.href.replace(/^mailto:/, "") ?? "";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const github = PROFILE.socials.find((item) => item.id === "github");
  const linkedin = PROFILE.socials.find((item) => item.id === "linkedin");

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-x-clip"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-20 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-accent-primary/10 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-12 left-0 h-64 w-64 -translate-x-1/3 rounded-full bg-accent-secondary/10 blur-[110px]"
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
              headingId="contact-heading"
              eyebrow="Get In Touch"
              title={
                <>
                  Let&apos;s <span className="text-gradient">Connect</span>
                </>
              }
              description="I'm always interested in connecting with people, exploring opportunities and discussing technology and innovative ideas."
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.88fr_1.12fr] lg:gap-10 items-start">
            {/* Left Column: Direct Email & Social Links */}
            <motion.div variants={fadeUp} className="flex flex-col gap-4">
              {/* Email Card */}
              <Card
                variant="interactive"
                className="flex flex-col gap-4 p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-primary/35 bg-accent-primary/12 text-violet-300">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex flex-col gap-0.5 min-w-0">
                      <span className="text-xs font-medium uppercase tracking-wider text-subtle">
                        Email
                      </span>
                      <a
                        href={`mailto:${EMAIL_ADDRESS}`}
                        className="truncate text-sm font-medium text-foreground transition-colors duration-200 hover:text-violet-300 sm:text-[15px]"
                      >
                        {EMAIL_ADDRESS}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    title={copied ? "Copied" : "Copy email"}
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-elevated text-muted transition-colors duration-200 hover:border-accent-primary/50 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </Card>

              {/* GitHub & LinkedIn */}
              {github ? (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary rounded-2xl"
                >
                  <Card
                    variant="interactive"
                    className="flex items-center justify-between gap-4 p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-secondary/35 bg-accent-secondary/12 text-blue-300">
                        <GithubIcon className="h-5 w-5" />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium uppercase tracking-wider text-subtle">
                          GitHub
                        </span>
                        <span className="truncate text-sm font-medium text-foreground sm:text-[15px]">
                          github.com/samruddhimhaske65-spec
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </Card>
                </a>
              ) : null}

              {linkedin ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-primary rounded-2xl"
                >
                  <Card
                    variant="interactive"
                    className="flex items-center justify-between gap-4 p-5 sm:p-6"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-primary/35 bg-accent-primary/12 text-violet-300">
                        <LinkedinIcon className="h-5 w-5" />
                      </span>
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <span className="text-xs font-medium uppercase tracking-wider text-subtle">
                          LinkedIn
                        </span>
                        <span className="truncate text-sm font-medium text-foreground sm:text-[15px]">
                          Samruddhi Mhaske
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
                      aria-hidden="true"
                    />
                  </Card>
                </a>
              ) : null}
            </motion.div>

            {/* Right Column: Validated Mailto Contact Form */}
            <motion.div variants={fadeUp}>
              <ContactForm recipientEmail={EMAIL_ADDRESS} />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
