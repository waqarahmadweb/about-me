import type { Education } from "@/types";

export const education: Education[] = [
  {
    degree: "BS in Software Engineering",
    institution: "COMSATS University Islamabad",
    location: "Attock Campus, Pakistan",
    period: "Sep 2015 – Jun 2019",
    gpa: "3.2",
    notes:
      "Core foundation in software engineering principles, algorithms, data structures, and systems design.",
  },
  {
    degree: "FSc Pre-Engineering",
    institution: "Government College Peshawar",
    location: "Peshawar, Pakistan",
    period: "2012 – 2014",
    notes: "Strong mathematical and analytical foundation.",
  },
];

export const continuousLearning = [
  {
    title: "Senior Full-Stack Engineering Roadmap",
    period: "2024 – Present",
    topics: [
      "Advanced React patterns",
      "Next.js App Router",
      "NestJS architecture",
      "PostgreSQL schema design",
      "JWT / OAuth2 PKCE",
    ],
  },
  {
    title: "AI-Assisted Engineering & Workflow Automation",
    period: "2025 – Present",
    topics: ["OpenClaw", "KiloCode", "n8n", "MCP-based integrations"],
  },
  {
    title: "Advanced WordPress Systems Engineering",
    period: "2020 – 2024",
    topics: [
      "Custom plugin architecture",
      "Hook/filter systems",
      "Database optimization",
      "Legacy system stabilization",
    ],
  },
];
