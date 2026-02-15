import type { IconType } from "react-icons";

export interface SocialLink {
  label: string;
  href: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  photo: string;
  summary: string;
  socials: SocialLink[];
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export interface Skill {
  name: string;
  icon: IconType;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  highlights: string[];
}

export interface TimelineEntry {
  type: "education" | "experience";
  title: string;
  organization: string;
  period: string;
  details: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
