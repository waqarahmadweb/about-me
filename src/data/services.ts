import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "technical-partner",
    title: "Technical Partner / Fractional CTO",
    tagline: "Strategic leadership for founders and growing teams",
    description:
      "Strategic technical leadership for startups and growing product teams. I help you make the right architectural decisions early so you don't pay for them later.",
    bullets: [
      "Product roadmap planning and architecture design",
      "Technical due diligence for investors and stakeholders",
      "System blueprinting and scalable design patterns",
      "Team structure, code quality standards, and hiring guidance",
      "Translating business requirements into technical strategy",
    ],
    stack: ["Architecture Planning", "System Design", "Technical Strategy"],
    icon: "layers",
    rateRange: "$25/hr · Project-based",
  },
  {
    id: "fullstack-development",
    title: "Full-Stack Application Development",
    tagline: "Production-ready React, Next.js, and Node.js platforms",
    description:
      "End-to-end application development with modern JavaScript frameworks. From booking engines and SaaS dashboards to internal tools — built right, the first time.",
    bullets: [
      "React and Next.js frontends with TypeScript",
      "Node.js and NestJS backends with REST APIs",
      "PostgreSQL and Prisma for reliable data architecture",
      "JWT and OAuth2 authentication systems",
      "Docker deployment on DigitalOcean or Vercel",
    ],
    stack: [
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "TypeScript",
    ],
    icon: "code",
    rateRange: "$15+/hr · From $2,000",
  },
  {
    id: "wordpress-architecture",
    title: "WordPress Architecture & Plugin Engineering",
    tagline: "Custom plugins and ecosystem-level solutions",
    description:
      "Custom plugin architecture, modular theme development, and ecosystem-level enhancements. Built for maintainability and long-term stability — not just to ship.",
    bullets: [
      "Custom plugin development from scratch",
      "Plugin compatibility layers and hook engineering",
      "WooCommerce customization and payment gateway integration",
      "Legacy plugin modernization and refactoring",
      "API integrations wired into WordPress admin and frontend",
    ],
    stack: ["PHP", "WordPress", "WooCommerce", "Hooks/Filters", "REST API"],
    icon: "puzzle",
    rateRange: "$10–15/hr · From $500",
  },
  {
    id: "platform-stabilization",
    title: "WordPress Platform Stabilization",
    tagline: "Recovery for broken, unstable, or high-debt environments",
    description:
      "I specialize in rescuing WordPress sites that others can't fix. Plugin conflicts, white screens, broken integrations, performance collapse — I diagnose and resolve root causes.",
    bullets: [
      "Deep plugin conflict investigation and resolution",
      "WooCommerce instability and payment failure fixes",
      "Performance optimization and database cleanup",
      "Legacy codebase stabilization and documentation",
      "Post-recovery hardening and preventive architecture",
    ],
    stack: ["WordPress", "PHP", "MySQL", "Chrome DevTools", "Query Monitor"],
    icon: "shield",
    rateRange: "From $100 · Diagnostic consultation available",
  },
  {
    id: "auth-infrastructure",
    title: "Authentication & Identity Infrastructure",
    tagline: "Secure, standards-based auth for modern applications",
    description:
      "Designing and implementing authentication systems that are secure by default. JWT, OAuth2 PKCE, session-based auth, and third-party identity provider integrations.",
    bullets: [
      "JWT and session-based authentication architecture",
      "OAuth2 PKCE flows for public clients",
      "Third-party SSO integrations (Google, GitHub, etc.)",
      "Token refresh strategies and security hardening",
      "Chrome extension OAuth2 integration",
    ],
    stack: ["JWT", "OAuth2", "PKCE", "Node.js", "NestJS"],
    icon: "lock",
    rateRange: "$15/hr · Project-based",
  },
  {
    id: "api-integration",
    title: "API Architecture & Integration Systems",
    tagline: "Complex third-party integrations done properly",
    description:
      "Architecting and implementing integrations that are reliable, documented, and maintainable. From payment orchestration to CRM sync to webhook automation.",
    bullets: [
      "REST API design and implementation",
      "Third-party API integrations (Stripe, Shippo, OpenAI, etc.)",
      "Event-driven webhook systems",
      "Payment gateway orchestration",
      "Data pipeline and scraping architectures",
    ],
    stack: ["REST APIs", "Node.js", "PHP", "Postman", "Webhooks"],
    icon: "git-merge",
    rateRange: "$12–15/hr · Project-based",
  },
  {
    id: "ai-automation",
    title: "AI-Assisted Workflow Automation",
    tagline: "Automate the repetitive, amplify the meaningful",
    description:
      "Building AI-powered workflows that eliminate manual work and create competitive leverage. From n8n pipelines to Chrome extensions to OpenAI-backed backends.",
    bullets: [
      "n8n workflow design and automation",
      "OpenAI API integration into existing platforms",
      "Chrome extension development with AI capabilities",
      "OpenClaw-assisted architectural planning",
      "Backend automation and scheduled task systems",
    ],
    stack: ["n8n", "OpenAI API", "OpenClaw", "Node.js", "Chrome Extensions"],
    icon: "zap",
    rateRange: "$15/hr · From $500",
  },
];

export const workflowSteps = [
  {
    step: 1,
    title: "Client Discovery",
    description:
      "Deep-dive consultation to understand your business goals, existing stack, and pain points.",
  },
  {
    step: 2,
    title: "Requirement Analysis",
    description:
      "Translate business needs into a clear technical specification with defined scope and deliverables.",
  },
  {
    step: 3,
    title: "Architecture Planning",
    description:
      "AI-assisted system design — blueprinting the solution before writing a single line of code.",
  },
  {
    step: 4,
    title: "Development",
    description:
      "Modular, maintainable code with regular check-ins and transparent progress via Git.",
  },
  {
    step: 5,
    title: "Testing & Validation",
    description:
      "Integration testing, API verification, cross-browser checks, and edge case coverage.",
  },
  {
    step: 6,
    title: "Deployment",
    description:
      "Production environment setup with zero-downtime rollouts and post-launch monitoring.",
  },
  {
    step: 7,
    title: "Maintenance & Iteration",
    description:
      "Ongoing optimization, security hardening, and iterative improvements as your product grows.",
  },
];

export const engagementModels = [
  {
    id: "fixed",
    title: "Fixed-Price Project",
    description:
      "Defined scope, agreed deliverables, and a firm price. Ideal for well-scoped plugin builds, integrations, and platform migrations.",
    ideal: "Clear scope, one-time projects",
    minimum: "$100",
  },
  {
    id: "retainer",
    title: "Monthly Retainer",
    description:
      "Ongoing technical partnership with a dedicated block of hours each month. Ideal for growing startups that need a reliable engineering partner.",
    ideal: "Scaling teams, ongoing development",
    minimum: "Contact for pricing",
  },
  {
    id: "consultation",
    title: "Diagnostic / Consultation",
    description:
      "Targeted session to diagnose a complex issue, audit a system, or plan an architecture. Get answers fast without committing to a full project.",
    ideal: "Architecture reviews, complex bugs",
    minimum: "$25/hr",
  },
];
