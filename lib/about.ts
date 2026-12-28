export interface EducationInfo {
  degree: string;
  year: string;
  college: string;
  university: string;
  graduationYear: string;
}

export interface InterestArea {
  id: "fullstack" | "ai" | "iot" | "embedded";
  label: string;
  accent: "purple" | "blue";
}

export interface FocusHighlight {
  id: "projects" | "problem-solving" | "learning";
  title: string;
  description: string;
}

export const ABOUT_DATA = {
  education: {
    degree: "B.E. Electronics and Telecommunication Engineering",
    year: "Third-year student",
    college: "International Institute of Information Technology, Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    graduationYear: "2028",
  } satisfies EducationInfo,
  interests: [
    { id: "fullstack", label: "Full-Stack Web Development", accent: "purple" },
    { id: "ai", label: "Artificial Intelligence", accent: "blue" },
    { id: "iot", label: "IoT", accent: "blue" },
    { id: "embedded", label: "Embedded Systems", accent: "purple" },
  ] as readonly InterestArea[],
  highlights: [
    {
      id: "projects",
      title: "Academic Projects & Hackathons",
      description:
        "Building practical skills through hands-on technical activities and project work.",
    },
    {
      id: "problem-solving",
      title: "Problem-Solving & Programming",
      description:
        "Turning ideas into practical projects through structured implementation.",
    },
    {
      id: "learning",
      title: "Continuous Learning",
      description:
        "Exploring emerging technologies and steadily expanding technical knowledge.",
    },
  ] as readonly FocusHighlight[],
} as const;
