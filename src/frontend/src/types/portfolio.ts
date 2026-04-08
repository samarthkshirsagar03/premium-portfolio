// ============================================================
// Portfolio TypeScript Interfaces
// These types match the shape of portfolioData.ts
// ============================================================

export interface PersonalInfo {
  // EDIT: Your personal information
  name: string;
  title: string;
  tagline: string;
  bio: string;
  bioShort: string;
  location: string;
  email: string;
  availableForWork: boolean;
  avatarUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // 0–100
  icon?: string; // Optional emoji or icon name
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export type ProjectCategory =
  | "All"
  | "Web"
  | "Mobile"
  | "Design"
  | "Open Source"
  | string;

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tech: string[];
  category: ProjectCategory;
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  year: number;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: "Full-time" | "Part-time" | "Contract" | "Freelance" | "Internship";
  startDate: string; // e.g. "Jan 2022"
  endDate: string; // e.g. "Present" or "Dec 2023"
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
  logoUrl?: string;
}

export interface ContactInfo {
  email: string;
  linkedin?: string;
  github?: string;
  twitter?: string;
  website?: string;
  resumeUrl?: string;
}

export interface PortfolioData {
  personal: PersonalInfo;
  skills: SkillCategory[];
  projects: Project[];
  experience: ExperienceItem[];
  contact: ContactInfo;
}
