export interface Project {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  techStack: string[];
  tags: ProjectTag[];
  url?: string;
  imageUrl?: string;
  client?: string;
  duration: string;
  featured: boolean;
  order?: number;
}

export type ProjectTag =
  | "featured"
  | "wordpress"
  | "fullstack"
  | "ecommerce"
  | "saas"
  | "automation"
  | "react"
  | "ai";

export interface Service {
  id: string;
  title: string;
  tagline: string;
  description: string;
  bullets: string[];
  stack: string[];
  icon: string;
  rateRange?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  handle?: string;
  platform: "Fiverr" | "Freelance" | "Direct";
}

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  type: "remote" | "on-site" | "hybrid";
  current: boolean;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  period: string;
  gpa?: string;
  notes?: string;
}

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number;
}

export type SkillCategory =
  | "frontend"
  | "backend"
  | "wordpress"
  | "database"
  | "devops"
  | "ai"
  | "tools";

export interface NavLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface SocialLink {
  platform: string;
  href: string;
  label: string;
  icon: string;
}

export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  url: string;
  ogImage: string;
  author: {
    name: string;
    email: string;
    location: string;
    timezone: string;
  };
  links: {
    github: string;
    linkedin: string;
    fiverr: string;
    discord: string;
    cal: string;
  };
}
