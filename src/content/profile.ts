/**
 * All editable content for the portfolio lives here.
 * Leave a value empty ("" or []) while it is unknown: the site shows a
 * tasteful "to be added" state instead of inventing anything.
 */

export type Project = {
  title: string;
  image?: string;
  description: string;
  contribution: string;
  tools: string[];
  outcome: string;
  url?: string;
};

export type Experience = {
  organization: string;
  title: string;
  duration: string;
  responsibilities: string[];
  contributions: string[];
};

export type SkillGroup = {
  title: string;
  /** Verified skills. Shown as tags. */
  items: string[];
  /** Prompts shown while `items` is empty. */
  toAdd: string[];
};

export const profile = {
  name: "Merjan Rahman",
  fullName: "", // add full name when ready
  location: "Gazipur, Bangladesh",
  email: "merjanrahman1@gmail.com",
  phone: "",
  linkedin: "",
  resumeFile: "/Merjan Rahman.pdf",
  education: {
    university: "Independent University, Bangladesh (IUB)",
    status: "Graduated",
    cgpa: "2.87",
    degree: "",
    major: "",
    graduationYear: "",
  },
  certifications: [] as string[],
  languages: [] as string[],
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Professional Skills",
    items: [],
    toAdd: ["Professional skills", "Communication skills", "Organizational skills"],
  },
  {
    title: "Technical Skills",
    items: [],
    toAdd: ["Software knowledge", "Computer skills", "Digital tools"],
  },
  {
    title: "Personal Development",
    items: [],
    toAdd: ["Personal strengths", "Languages", "Relevant interests"],
  },
];

export const projects: Project[] = [];
export const experiences: Experience[] = [];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#education", label: "Education" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#interests", label: "Interests" },
  { href: "#vision", label: "Vision" },
  { href: "#resume", label: "Resume" },
] as const;
