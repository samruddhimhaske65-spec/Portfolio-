import { existsSync } from "node:fs";
import path from "node:path";
import { AboutSection } from "@/components/about";
import { ContactSection } from "@/components/contact";
import { EducationSection } from "@/components/education";
import { ExperienceSection } from "@/components/experience";
import { HeroSection } from "@/components/hero";
import { ProjectsSection } from "@/components/projects";
import { ServicesSection } from "@/components/services";
import { SkillsSection } from "@/components/skills";

export default function Home() {
  const resumeAvailable = existsSync(
    path.join(process.cwd(), "public", "resume.pdf")
  );

  return (
    <>
      <HeroSection resumeAvailable={resumeAvailable} />
      <AboutSection />
      <EducationSection />
      <SkillsSection />
      <ProjectsSection />
      <ExperienceSection />
      <ServicesSection />
      <ContactSection />
    </>
  );
}
