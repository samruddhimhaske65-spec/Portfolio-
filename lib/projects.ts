export type ProjectVisual = "voice" | "circuit" | "solar" | "crane";

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  tags: readonly string[];
  visual: ProjectVisual;
  accent: "purple" | "blue";
  githubUrl?: string;
  liveUrl?: string;
}

/**
 * Editable list of portfolio projects.
 * Add optional `githubUrl` or `liveUrl` values when links are ready.
 */
export const PROJECTS: readonly ProjectItem[] = [
  {
    id: "voice-cloning-detection",
    title: "AI-Powered Voice Cloning Detection System",
    category: "Artificial Intelligence / Software Development",
    description:
      "A project focused on identifying AI-generated voice impersonation using voice analysis and risk assessment to help detect potentially fraudulent calls.",
    tags: ["Artificial Intelligence", "Voice Analysis", "Risk Assessment"],
    visual: "voice",
    accent: "purple",
  },
  {
    id: "circuit-diagram-accessibility",
    title: "Circuit Diagram Accessibility for Visually Impaired Users",
    category: "Artificial Intelligence / Accessibility",
    description:
      "A system designed to convert circuit diagram images into understandable textual descriptions, identifying electronic components and explaining their functions for visually impaired users.",
    tags: ["Artificial Intelligence", "Computer Vision", "Accessibility"],
    visual: "circuit",
    accent: "blue",
  },
  {
    id: "solar-pv-monitoring",
    title: "IoT-Based Solar PV Monitoring & Battery Management System",
    category: "IoT / Renewable Energy",
    description:
      "An IoT-based system designed to monitor solar panel performance and battery parameters, and support intelligent power management.",
    tags: ["IoT", "Solar PV Monitoring", "Battery Management"],
    visual: "solar",
    accent: "purple",
  },
  {
    id: "wifi-controlled-crane-esp32",
    title: "Wi-Fi Controlled Crane Using ESP32",
    category: "IoT / Embedded Systems",
    description:
      "An ESP32-based crane control system that allows wireless operation through a web-based interface.",
    tags: ["ESP32", "IoT", "Embedded Systems", "Web Interface"],
    visual: "crane",
    accent: "blue",
  },
] as const;
