"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code2, Cpu, Layers, Palette, Sparkles } from "lucide-react";
import { Badge, Button, Card, SectionHeading } from "@/components/ui";
import { fadeUp, staggerContainer, VIEWPORT_ONCE } from "@/lib/motion";

const COLOR_TOKENS = [
  { name: "Main Background", token: "--bg-primary", hex: "#080A12", swatch: "bg-background border border-border" },
  { name: "Secondary Background", token: "--bg-secondary", hex: "#101525", swatch: "bg-surface border border-border" },
  { name: "Primary Blue", token: "--accent-blue", hex: "#3B82F6", swatch: "bg-accent-blue" },
  { name: "Accent Purple", token: "--accent-purple", hex: "#8B5CF6", swatch: "bg-accent-purple" },
  { name: "Main Text", token: "--text-primary", hex: "#FFFFFF", swatch: "bg-foreground" },
  { name: "Secondary Text", token: "--text-secondary", hex: "#A1A1AA", swatch: "bg-muted" },
  { name: "Borders", token: "--border-default", hex: "#252B3B", swatch: "bg-border" },
];

export function DesignSystemPreview() {
  return (
    <div className="relative flex-1 overflow-hidden">
      <div
        className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60"
        aria-hidden="true"
      />

      <div className="container-portfolio section-padding relative flex flex-col gap-16 sm:gap-20">
        {/* Foundation Header */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start gap-5 max-w-3xl"
        >
          <motion.div variants={fadeUp}>
            <Badge variant="gradient">
              <Sparkles className="h-3.5 w-3.5 text-accent-blue" aria-hidden="true" />
              Design System Foundation
            </Badge>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Portfolio theme &amp;{" "}
            <span className="text-gradient">visual foundation</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-base leading-relaxed text-muted sm:text-lg max-w-2xl"
          >
            Global dark theme tokens, typography scale, spacing rhythm, subtle
            blue-to-purple accents, and reduced-motion-safe primitives ready for
            upcoming portfolio sections.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap items-center gap-3 pt-1">
            <Button variant="primary">
              Primary Action
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
            <Button variant="secondary">Secondary Action</Button>
            <Button variant="ghost">Ghost Action</Button>
          </motion.div>
        </motion.div>

        <div className="divider-gradient" aria-hidden="true" />

        {/* Color Palette */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="flex flex-col gap-8"
          aria-labelledby="palette-heading"
        >
          <motion.div variants={fadeUp}>
            <SectionHeading
              headingId="palette-heading"
              eyebrow="Palette"
              title="Color tokens"
              description="Consistent dark surfaces paired with accessible text contrast and restrained blue/purple accents."
            />
          </motion.div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {COLOR_TOKENS.map((item) => (
              <motion.div key={item.token} variants={fadeUp}>
                <Card variant="interactive" className="flex flex-col gap-4 p-5 sm:p-5 h-full">
                  <div className={`h-14 w-full rounded-xl ${item.swatch}`} />
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium text-foreground">{item.name}</p>
                    <p className="font-mono text-xs text-muted">{item.hex}</p>
                    <p className="font-mono text-[11px] text-subtle">{item.token}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Typography & Reusable Primitives */}
        <motion.section
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          className="grid grid-cols-1 gap-6 lg:grid-cols-2"
          aria-label="Typography and component tokens"
        >
          <motion.div variants={fadeUp}>
            <Card className="flex flex-col gap-5 h-full">
              <div className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                <Palette className="h-4 w-4 text-accent-blue" aria-hidden="true" />
                Typography hierarchy
              </div>
              <div className="flex flex-col gap-4 border-t border-border pt-5">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Display / H1 · Geist Sans
                  </span>
                  <p className="text-3xl font-semibold tracking-tight text-foreground mt-1">
                    Clean &amp; modern
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Body · #A1A1AA
                  </span>
                  <p className="text-[15px] leading-relaxed text-muted mt-1">
                    Readable contrast and balanced line length designed for quick
                    scanning by internship recruiters and engineering teams.
                  </p>
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Mono · Geist Mono
                  </span>
                  <p className="font-mono text-sm text-foreground mt-1">
                    #080A12 · #101525 · #3B82F6 · #8B5CF6
                  </p>
                </div>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeUp}>
            <Card variant="glass" className="flex flex-col gap-5 h-full">
              <div className="flex items-center gap-2.5 text-sm font-medium text-foreground">
                <Layers className="h-4 w-4 text-accent-purple" aria-hidden="true" />
                Reusable primitives
              </div>
              <div className="flex flex-col gap-5 border-t border-border pt-5">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="neutral">Neutral</Badge>
                  <Badge variant="blue">
                    <Cpu className="h-3 w-3" aria-hidden="true" />
                    Blue Accent
                  </Badge>
                  <Badge variant="purple">
                    <Code2 className="h-3 w-3" aria-hidden="true" />
                    Purple Accent
                  </Badge>
                  <Badge variant="gradient">Gradient</Badge>
                </div>
                <p className="text-sm leading-relaxed text-muted">
                  Ready-to-use <code className="font-mono text-xs text-foreground">Button</code>,{" "}
                  <code className="font-mono text-xs text-foreground">ButtonLink</code>,{" "}
                  <code className="font-mono text-xs text-foreground">Card</code>,{" "}
                  <code className="font-mono text-xs text-foreground">Badge</code>, and{" "}
                  <code className="font-mono text-xs text-foreground">SectionHeading</code>{" "}
                  components wired to the shared design tokens and motion config.
                </p>
              </div>
            </Card>
          </motion.div>
        </motion.section>
      </div>
    </div>
  );
}
