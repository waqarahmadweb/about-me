import type { Skill } from "@/types";

export const skills: Skill[] = [
  // WordPress
  { name: "Custom Plugins", category: "wordpress" },
  { name: "Custom Themes", category: "wordpress" },
  { name: "Gutenberg & ACF Blocks", category: "wordpress" },
  { name: "WooCommerce", category: "wordpress" },
  { name: "Hooks & Filters", category: "wordpress" },
  { name: "Plugin Conflicts", category: "wordpress" },
  { name: "Timber / Twig", category: "wordpress" },
  { name: "Elementor", category: "wordpress" },
  { name: "Divi", category: "wordpress" },

  // Front end
  { name: "React", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "HTML / CSS", category: "frontend" },

  // Back end
  { name: "PHP", category: "backend" },
  { name: "Node.js", category: "backend" },
  { name: "REST APIs", category: "backend" },
  { name: "Webhooks", category: "backend" },
  { name: "JWT / OAuth2", category: "backend" },

  // Data and content
  { name: "MySQL", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Prisma", category: "database" },
  { name: "Sanity", category: "database" },
  { name: "Strapi", category: "database" },
  { name: "Algolia", category: "database" },

  // Quality
  { name: "Core Web Vitals", category: "quality" },
  { name: "Schema (JSON-LD)", category: "quality" },
  { name: "Technical SEO", category: "quality" },
  { name: "Accessibility", category: "quality" },

  // AI and automation
  { name: "OpenAI API", category: "ai" },
  { name: "n8n", category: "ai" },
  { name: "OpenClaw", category: "ai" },
  { name: "Claude Code", category: "ai" },

  // Servers and tools
  { name: "Git", category: "tools" },
  { name: "Docker", category: "tools" },
  { name: "NGINX", category: "tools" },
  { name: "DigitalOcean", category: "tools" },
  { name: "Vercel", category: "tools" },
  { name: "cPanel", category: "tools" },
];

export const skillCategories: Record<
  Skill["category"],
  { label: string; description: string }
> = {
  wordpress: {
    label: "WordPress",
    description: "Plugins, themes, blocks and WooCommerce",
  },
  frontend: {
    label: "Front End",
    description: "React, Next.js and TypeScript",
  },
  backend: {
    label: "Back End",
    description: "PHP, Node.js and APIs",
  },
  database: {
    label: "Data & Content",
    description: "Databases, content systems and search",
  },
  quality: {
    label: "Speed, SEO & Accessibility",
    description: "Sites that load fast and work for everyone",
  },
  ai: {
    label: "AI & Automation",
    description: "AI features and less manual work",
  },
  tools: {
    label: "Servers & Tools",
    description: "Hosting, deployment and version control",
  },
};
