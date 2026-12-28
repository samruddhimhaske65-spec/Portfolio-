export interface EducationEntry {
  id: string;
  degree: string;
  branch: string;
  college: string;
  university: string;
  status: string;
  expectedGraduation: string;
}

export const EDUCATION_ENTRIES: readonly EducationEntry[] = [
  {
    id: "be-entc",
    degree: "Bachelor of Engineering (B.E.)",
    branch: "Electronics and Telecommunication Engineering",
    college: "International Institute of Information Technology, Pune",
    university: "Savitribai Phule Pune University (SPPU)",
    status: "Third Year",
    expectedGraduation: "2028",
  },
] as const;
