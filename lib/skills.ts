export type SkillIconName =
  | "code"
  | "terminal"
  | "braces"
  | "coffee"
  | "file-code"
  | "globe"
  | "palette"
  | "atom"
  | "layers"
  | "server"
  | "wind"
  | "database"
  | "flame"
  | "zap"
  | "cpu"
  | "circuit"
  | "microchip"
  | "radio"
  | "git-branch"
  | "github"
  | "laptop"
  | "sparkles"
  | "activity"
  | "wrench";

export interface SkillItem {
  name: string;
  icon: SkillIconName;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconName;
  accent: "purple" | "blue";
  skills: readonly SkillItem[];
}

/**
 * Editable list of technical skills grouped by category.
 * Add or remove entries here to update the Skills section automatically.
 */
export const SKILL_CATEGORIES: readonly SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    icon: "code",
    accent: "purple",
    skills: [
      { name: "C", icon: "terminal" },
      { name: "C++", icon: "braces" },
      { name: "Python", icon: "file-code" },
      { name: "Java", icon: "coffee" },
      { name: "JavaScript", icon: "code" },
    ],
  },
  {
    id: "web-development",
    title: "Web Development",
    icon: "globe",
    accent: "blue",
    skills: [
      { name: "HTML5", icon: "file-code" },
      { name: "CSS3", icon: "palette" },
      { name: "React.js", icon: "atom" },
      { name: "Next.js", icon: "layers" },
      { name: "Node.js", icon: "server" },
      { name: "Tailwind CSS", icon: "wind" },
    ],
  },
  {
    id: "database-and-backend",
    title: "Database and Backend",
    icon: "database",
    accent: "purple",
    skills: [
      { name: "MySQL", icon: "database" },
      { name: "MongoDB", icon: "layers" },
      { name: "Firebase", icon: "flame" },
      { name: "Supabase", icon: "zap" },
    ],
  },
  {
    id: "iot-and-embedded-systems",
    title: "IoT and Embedded Systems",
    icon: "cpu",
    accent: "blue",
    skills: [
      { name: "Arduino", icon: "circuit" },
      { name: "ESP32", icon: "radio" },
      { name: "8051 Microcontroller", icon: "microchip" },
      { name: "ARM", icon: "cpu" },
      { name: "Embedded C", icon: "terminal" },
    ],
  },
  {
    id: "development-tools",
    title: "Development Tools",
    icon: "wrench",
    accent: "purple",
    skills: [
      { name: "Git", icon: "git-branch" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "laptop" },
      { name: "Antigravity", icon: "sparkles" },
      { name: "MATLAB", icon: "activity" },
      { name: "Proteus", icon: "circuit" },
    ],
  },
] as const;
