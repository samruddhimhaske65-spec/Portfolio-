export interface SocialLinkItem {
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
  external: boolean;
}

export const PROFILE = {
  fullName: "Samruddhi Mhaske",
  shortName: "Samruddhi",
  greeting: "Hi, I'm",
  education: "Third-year Electronics and Telecommunication Engineering student",
  introduction:
    "I am an Electronics and Telecommunication Engineering student passionate about software development, full-stack web development, IoT and embedded systems. I enjoy exploring new technologies and building practical solutions to real-world problems.",
  designations: [
    "Full-Stack Developer",
    "Software Developer",
    "IoT Enthusiast",
    "Embedded Systems Enthusiast",
  ] as const,
  profileImage: {
    src: "/profile.jpeg",
    alt: "Portrait of Samruddhi Mhaske",
  },
  resumeHref: "/resume.pdf",
  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/samruddhimhaske65-spec",
      external: true,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/samruddhi-mhaske-878b7b377",
      external: true,
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:samruddhimhaske65@gmail.com",
      external: false,
    },
  ] as readonly SocialLinkItem[],
} as const;
