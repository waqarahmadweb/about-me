import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "tatted-ai",
    title: "Tatted.ai",
    tagline: "AI tattoo design website on WordPress.",
    description:
      "Visitors create tattoo designs from text or an image. I built the full site, with its own generator page, style browsing and a gallery.",
    problem:
      "The client wanted a tattoo website where visitors get their own AI designs.",
    solution:
      "I built the full WordPress site with Elementor. Text becomes a tattoo image through the GetIMG API, and an image is turned into a tattoo style through the OpenAI API.",
    result: "The site is live, with a free generator.",
    techStack: ["WordPress", "Elementor", "OpenAI API", "GetIMG API"],
    tags: ["featured", "wordpress", "ai"],
    url: "https://tatted.ai/",
    duration: "2026",
    featured: true,
  },
  {
    slug: "case-tracker",
    title: "Case Tracker",
    tagline:
      "WordPress plugin that checks and sorts leads for a legal service.",
    description:
      "The plugin has its own database table and a dashboard for the staff. It sends result emails with retry and a resend button, and a demo mode makes testing safe.",
    problem: "Staff had to check every lead by hand.",
    solution:
      "I built a form that checks each lead through an outside records API and sorts it into green, yellow or red for staff review.",
    result: "Leads are checked and sorted as soon as the form is sent.",
    techStack: ["WordPress", "PHP", "JavaScript", "REST API"],
    tags: ["featured", "wordpress", "automation"],
    duration: "Mar to Apr 2026",
    featured: true,
  },
  {
    slug: "maidsbrooms",
    title: "MaidsBrooms",
    tagline: "Booking form and price calculator for a cleaning company.",
    description:
      "The booking form went step by step through service, extras, date and review. The live link shows the price calculator: visitors pick the home size, bedrooms and bathrooms, and see the one-time, weekly, biweekly and monthly price.",
    problem:
      "The company needed its own booking form in place of the standard one.",
    solution:
      "I built the form in React with live prices from Launch27. A WordPress plugin checked the data and sent each booking there.",
    techStack: [
      "React",
      "Zustand",
      "WordPress REST API",
      "PHP",
      "Launch27 API",
    ],
    tags: ["featured", "react", "wordpress"],
    url: "https://hellomaids.com/pricing/",
    duration: "Oct 2025 to Mar 2026",
    featured: true,
  },
  {
    slug: "football-tickets-hub",
    title: "Football Tickets Hub",
    tagline: "Ticket dashboard and API for a football ticket shop.",
    description:
      "The shop sells tickets for UK and European football matches. I built the ticket dashboard and the API behind it.",
    problem:
      "The team needed an admin dashboard to manage the site's data, like the WordPress dashboard.",
    solution:
      "I built an admin dashboard to manage tickets, a GraphQL API for matches and tickets, and dynamic pricing.",
    techStack: ["Next.js", "GraphQL", "Apollo", "Prisma", "PostgreSQL"],
    tags: ["featured", "fullstack", "react", "ecommerce"],
    url: "https://footballticketshub.com/",
    duration: "Apr to Jun 2025",
    featured: true,
  },
  {
    slug: "nature-explorer-tours",
    title: "Nature Explorer Tours",
    tagline: "Tour company website, rebuilt from WordPress to Next.js.",
    description:
      "I built both versions alone. The first site ran on WordPress, with a tour booking checkout in WooCommerce. The live site is the new one in Next.js.",
    problem:
      "The client wanted a faster site and a better experience than the first version gave.",
    solution: "I rebuilt the website in Next.js.",
    result:
      "The new site scores 100 for accessibility and SEO in Google PageSpeed.",
    techStack: ["Next.js", "WordPress", "WooCommerce"],
    tags: ["featured", "react", "wordpress"],
    url: "https://natureexplorertours.com/",
    duration: "First site in 2025",
    featured: true,
  },
  {
    slug: "magna-foodservice",
    title: "Magna Foodservice",
    tagline: "UK wholesale food shop on WooCommerce.",
    description: "I worked on the shop's custom theme, on fixes and on speed.",
    problem: "The shop was slow and hard to manage with a big product list.",
    solution:
      "I built a custom theme, cleaned up the WooCommerce code and made the database queries faster.",
    techStack: ["WordPress", "WooCommerce", "PHP"],
    tags: ["featured", "wordpress", "ecommerce"],
    url: "https://www.magnafoodservice.co.uk/",
    duration: "About 2024 to 2025",
    featured: true,
  },
  {
    slug: "bunnies-garden",
    title: "Bunnies Garden",
    tagline: "My own online rabbit shop with orders and an admin area.",
    description:
      "A small family side business. I build the website alone and I am still working on it.",
    solution:
      "The shop sells single rabbits and pairs, with sale prices, a waiting list and reviews. The admin area covers rabbits, pairs, litters, guides, orders and a sales report.",
    techStack: [
      "Next.js",
      "PostgreSQL",
      "Drizzle",
      "Better Auth",
      "Cloudinary",
    ],
    tags: ["fullstack", "react", "ecommerce"],
    url: "https://bunniesgarden.vercel.app/",
    duration: "Dec 2026 to now",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
