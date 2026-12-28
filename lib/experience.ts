export type ActivityIconName = "lightbulb" | "users" | "cpu" | "terminal";

export interface ActivityItem {
  id: string;
  title: string;
  typeLabel: string;
  icon: ActivityIconName;
  accent: "purple" | "blue";
  points: readonly string[];
}

/**
 * Editable list of hackathons, workshops, and academic technical activities.
 */
export const EXPERIENCE_ACTIVITIES: readonly ActivityItem[] = [
  {
    id: "sih-2026",
    title: "Smart India Hackathon (SIH 2026)",
    typeLabel: "Hackathon",
    icon: "lightbulb",
    accent: "purple",
    points: [
      "Participated in the Smart India Hackathon 2026.",
      "Worked on an AI-powered voice cloning detection concept.",
      "Focused on identifying AI-generated voice impersonation and assessing potential risks.",
    ],
  },
  {
    id: "ieee-women-hackathon",
    title: "IEEE Women Hackathon",
    typeLabel: "Hackathons",
    icon: "users",
    accent: "blue",
    points: [
      "Participated in IEEE Women hackathons.",
      "Gained exposure to collaborative problem-solving and technical idea development.",
    ],
  },
  {
    id: "vlsi-workshop",
    title: "VLSI Workshop",
    typeLabel: "Technical Workshop",
    icon: "cpu",
    accent: "purple",
    points: [
      "Participated in a VLSI technical workshop.",
      "Developed exposure to VLSI concepts and related technologies.",
    ],
  },
  {
    id: "academic-projects",
    title: "Academic Project Development",
    typeLabel: "Project Work",
    icon: "terminal",
    accent: "blue",
    points: [
      "Worked on projects involving web development, IoT, embedded systems and artificial intelligence.",
      "Focused on practical implementation and learning through experimentation.",
    ],
  },
] as const;
