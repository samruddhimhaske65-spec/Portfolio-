export type InterestIconName = "code" | "wifi" | "sparkles" | "cpu";

export interface InterestAreaCard {
  id: string;
  index: string;
  title: string;
  description: string;
  icon: InterestIconName;
  accent: "purple" | "blue";
}

/**
 * Editable list of technical interests and development focus areas.
 */
export const AREAS_OF_INTEREST: readonly InterestAreaCard[] = [
  {
    id: "full-stack-web-development",
    index: "01",
    title: "Full-Stack Web Development",
    description:
      "Interested in building responsive and interactive web applications using modern frontend and backend technologies.",
    icon: "code",
    accent: "purple",
  },
  {
    id: "iot-solutions",
    index: "02",
    title: "IoT Solutions",
    description:
      "Interested in developing connected systems that combine sensors, microcontrollers and software for practical applications.",
    icon: "wifi",
    accent: "blue",
  },
  {
    id: "ai-powered-applications",
    index: "03",
    title: "AI-Powered Applications",
    description:
      "Interested in exploring artificial intelligence and integrating intelligent features into useful software applications.",
    icon: "sparkles",
    accent: "purple",
  },
  {
    id: "embedded-systems-development",
    index: "04",
    title: "Embedded Systems Development",
    description:
      "Interested in microcontrollers, embedded programming, hardware-software integration and automation.",
    icon: "cpu",
    accent: "blue",
  },
] as const;
