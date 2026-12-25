import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "wordpress-development",
    title: "WordPress Websites, Blocks and Plugins",
    tagline: "A full website, or custom parts your team can manage",
    description:
      "Full websites, custom blocks, themes and plugins that your team can manage. I build from a design you have, or with a theme or builder.",
    bullets: [
      "Custom plugins, themes and Gutenberg blocks",
      "WooCommerce shops, bookings and forms",
      "Links to payment, shipping or CRM tools",
    ],
    stack: ["WordPress", "PHP", "WooCommerce", "ACF"],
    icon: "puzzle",
    rateRange: "$15-20/hr",
  },
  {
    id: "wordpress-fixes",
    title: "Fixing and Speeding Up WordPress Sites",
    tagline: "The real cause found and fixed, and a faster site",
    description:
      "For sites that keep breaking, load slowly or came to you in a mess. You also get a short note on what was wrong.",
    bullets: [
      "Plugin conflicts and broken checkouts",
      "Hacked sites and sites that are down",
      "Speed, accessibility and technical SEO",
    ],
    stack: ["WordPress", "PHP", "MySQL", "Core Web Vitals"],
    icon: "shield",
    rateRange: "$15-20/hr",
  },
  {
    id: "fullstack-apps",
    title: "Full-Stack Web Apps",
    tagline: "For when WordPress is not enough",
    description:
      "A working web app with sign-in, a database and an admin area, ready to go live.",
    bullets: [
      "Dashboards and custom tools",
      "Sign-in systems and APIs",
      "PostgreSQL databases",
    ],
    stack: ["React", "Next.js", "Node.js", "PostgreSQL"],
    icon: "code",
    rateRange: "$20-25/hr",
  },
  {
    id: "ai-automation",
    title: "AI Features and Automation",
    tagline: "AI inside your website, or manual work done automatically",
    description:
      "I add AI to a website or app, or automate the task that takes your team the most time.",
    bullets: [
      "AI features with the OpenAI API",
      "Workflows with n8n and OpenClaw",
      "Chrome extensions",
    ],
    stack: ["OpenAI API", "n8n", "OpenClaw", "Chrome Extensions"],
    icon: "zap",
    rateRange: "$20-25/hr",
  },
  {
    id: "monthly-care",
    title: "Monthly Care",
    tagline: "One person who knows your site",
    description:
      "Long-term help after a project, by the hour or for a fixed monthly price.",
    bullets: [
      "Updates and backups",
      "Small changes",
      "Speed and security checks",
    ],
    stack: ["WordPress", "Next.js"],
    icon: "layers",
    rateRange: "By the hour or a fixed monthly price",
  },
];

export const workflowSteps = [
  {
    step: 1,
    title: "Talk",
    description: "We talk about the goal and the limits.",
  },
  {
    step: 2,
    title: "Write It Down",
    description: "I write down what is needed and what could go wrong.",
  },
  {
    step: 3,
    title: "Plan",
    description: "I plan the build before I write code.",
  },
  {
    step: 4,
    title: "Build",
    description: "I build in small parts with Git.",
  },
  {
    step: 5,
    title: "Test",
    description: "I test on phone and desktop.",
  },
  {
    step: 6,
    title: "Go Live",
    description: "The work goes live safely.",
  },
  {
    step: 7,
    title: "Look After It",
    description: "I look after it and improve it.",
  },
];

export const engagementModels = [
  {
    id: "hourly",
    title: "By the Hour",
    description: "For open or changing work, and for fixes.",
    ideal: "Fixes and work that may change",
    price: "$15-20/hr WordPress, $20-25/hr full-stack and AI",
  },
  {
    id: "project",
    title: "Per Project",
    description: "I look at the system first, then give a fixed price.",
    ideal: "Clear work with a clear end",
    price: "Fixed price",
  },
  {
    id: "monthly",
    title: "Monthly",
    description: "Long-term help for a fixed price each month.",
    ideal: "Sites that need regular care",
    price: "Agreed with you",
  },
];
