import type { Skill } from "@/types";

export const skills: Skill[] = [
  // Frontend
  { name: "React", category: "frontend", proficiency: 5 },
  { name: "Next.js", category: "frontend", proficiency: 5 },
  { name: "TypeScript", category: "frontend", proficiency: 4 },
  { name: "JavaScript", category: "frontend", proficiency: 5 },
  { name: "Tailwind CSS", category: "frontend", proficiency: 5 },
  { name: "HTML / CSS", category: "frontend", proficiency: 5 },

  // Backend
  { name: "Node.js", category: "backend", proficiency: 4 },
  { name: "NestJS", category: "backend", proficiency: 4 },
  { name: "PHP", category: "backend", proficiency: 5 },
  { name: "REST APIs", category: "backend", proficiency: 5 },
  { name: "JWT / OAuth2", category: "backend", proficiency: 4 },
  { name: "Webhooks", category: "backend", proficiency: 4 },

  // WordPress
  { name: "Custom Plugins", category: "wordpress", proficiency: 5 },
  { name: "Custom Themes", category: "wordpress", proficiency: 5 },
  { name: "WooCommerce", category: "wordpress", proficiency: 5 },
  { name: "Hooks & Filters", category: "wordpress", proficiency: 5 },
  { name: "Elementor", category: "wordpress", proficiency: 4 },
  { name: "Plugin Debugging", category: "wordpress", proficiency: 5 },

  // Database
  { name: "PostgreSQL", category: "database", proficiency: 4 },
  { name: "MySQL", category: "database", proficiency: 5 },
  { name: "Prisma ORM", category: "database", proficiency: 4 },

  // DevOps
  { name: "Docker", category: "devops", proficiency: 4 },
  { name: "NGINX", category: "devops", proficiency: 4 },
  { name: "DigitalOcean", category: "devops", proficiency: 4 },
  { name: "Vercel", category: "devops", proficiency: 4 },
  { name: "PM2", category: "devops", proficiency: 3 },
  { name: "Linux / SSH", category: "devops", proficiency: 4 },

  // AI & Automation
  { name: "OpenClaw", category: "ai", proficiency: 5 },
  { name: "n8n", category: "ai", proficiency: 4 },
  { name: "Claude Code", category: "ai", proficiency: 5 },
  { name: "OpenAI API", category: "ai", proficiency: 4 },
  { name: "KiloCode", category: "ai", proficiency: 4 },

  // Tools
  { name: "Git / GitHub", category: "tools", proficiency: 5 },
  { name: "Postman", category: "tools", proficiency: 4 },
  { name: "Composer", category: "tools", proficiency: 4 },
  { name: "Chrome DevTools", category: "tools", proficiency: 5 },
];

export const skillCategories: Record<
  Skill["category"],
  { label: string; description: string }
> = {
  frontend: {
    label: "Frontend",
    description: "React, Next.js, TypeScript & modern UI",
  },
  backend: {
    label: "Backend",
    description: "Node.js, NestJS, PHP & API architecture",
  },
  wordpress: {
    label: "WordPress",
    description: "Plugins, themes, WooCommerce & debugging",
  },
  database: {
    label: "Database",
    description: "PostgreSQL, MySQL & Prisma ORM",
  },
  devops: {
    label: "DevOps",
    description: "Docker, NGINX, Vercel & Linux servers",
  },
  ai: {
    label: "AI & Automation",
    description: "OpenClaw, n8n & AI-assisted workflows",
  },
  tools: {
    label: "Tools",
    description: "Git, Postman, Composer & DevTools",
  },
};
