import type { Project } from "@/types";

export const projects: Project[] = [
  // ── FEATURED ──────────────────────────────────────────────────────────────

  {
    slug: "maids-brooms",
    title: "MaidsBrooms Booking Platform",
    tagline:
      "Decoupled booking engine replacing rigid off-the-shelf SaaS for a home-cleaning business.",
    description:
      "A custom full-stack booking platform built to replace an expensive and inflexible SaaS tool. Features a multi-step booking engine, real-time availability, secure admin dashboard, and JWT-authenticated REST API backend.",
    problem:
      "The client was locked into a costly SaaS booking tool that couldn't accommodate their specific service areas, pricing rules, or backend reporting needs. Off-the-shelf plugins introduced too many constraints.",
    solution:
      "Built a fully custom booking platform: React frontend with a multi-step form flow, WordPress REST API backend, PostgreSQL for persistent data, and Prisma as the ORM. Deployed on DigitalOcean using Docker, NGINX, and PM2.",
    result:
      "Delivered a platform that processes 500+ booking requests monthly, reduced operational costs compared to the previous SaaS tool, and gave the client full control over their booking logic and data.",
    techStack: [
      "React",
      "Next.js",
      "WordPress REST API",
      "PostgreSQL",
      "Prisma",
      "JWT",
      "Docker",
      "NGINX",
      "PM2",
      "DigitalOcean",
    ],
    tags: ["featured", "fullstack", "react"],
    url: undefined,
    client: "MaidsBrooms",
    duration: "3 months",
    featured: true,
    order: 1,
  },
  {
    slug: "tatted-ai",
    title: "Tatted.ai — AI Tattoo Generator",
    tagline:
      "AI-powered tattoo design platform where users describe ideas and receive unique designs.",
    description:
      "A WordPress-powered SaaS platform that lets users describe a tattoo concept in text and receive AI-generated designs across multiple styles. Integrated with GetIMG API for image generation and OpenAI for prompt enhancement.",
    problem:
      "The client wanted an MVP tattoo design platform that felt premium and was easy to manage, without requiring a custom backend from scratch.",
    solution:
      "Built on WordPress with Elementor for the frontend UI. Wired in GetIMG API for text-to-image generation and OpenAI API for intelligent prompt refinement. Custom plugin handles API calls, rate limiting, and result storage.",
    result:
      "A production-ready AI tattoo platform generating thousands of monthly design requests, with a no-code-friendly admin interface the client can manage independently.",
    techStack: [
      "WordPress",
      "PHP",
      "Elementor",
      "GetIMG API",
      "OpenAI API",
      "JavaScript",
    ],
    tags: ["featured", "wordpress", "ai"],
    url: "https://tatted.ai",
    client: "Tatted.ai",
    duration: "6 weeks",
    featured: true,
    order: 2,
  },
  {
    slug: "case-tracker-plugin",
    title: "Case Tracker WordPress Plugin",
    tagline:
      "Legal intake automation system with eligibility screening and custom CRM.",
    description:
      "A custom WordPress plugin that automates legal case intake — multi-step eligibility forms, SearchBug API integration for identity verification, custom lead database, and a full admin dashboard for case management.",
    problem:
      "The client needed to automate the screening of hundreds of monthly legal inquiries, reducing manual admin work while maintaining compliance with their intake process.",
    solution:
      "Built a custom WordPress plugin with a conditional multi-step form flow, SearchBug API integration for automated eligibility checks, custom database tables for lead storage, and a purpose-built admin dashboard with filtering and export.",
    result:
      "Reduced intake processing time from hours to minutes. Automated 80% of initial eligibility screening, and gave the legal team a clean CRM-style interface to manage their pipeline.",
    techStack: [
      "WordPress",
      "PHP",
      "JavaScript",
      "SearchBug API",
      "MySQL",
      "AJAX",
    ],
    tags: ["featured", "wordpress", "automation"],
    client: "Legal Services Client",
    duration: "2 months",
    featured: true,
    order: 3,
  },
  {
    slug: "divi-dynamic-content-helper",
    title: "Divi Dynamic Content Helper",
    tagline:
      "Compatibility layer eliminating conflicts between Divi ecosystem plugins.",
    description:
      "A custom WordPress plugin that engineers a controlled compatibility layer between conflicting Divi-based plugins. Uses hook priority management and filter overrides to achieve 100% system stability without modifying core plugin files.",
    problem:
      "Two critical Divi plugins the client depended on had an incompatible hook execution order, causing rendering failures and data loss across their site. No off-the-shelf fix existed.",
    solution:
      "Built a lightweight compatibility plugin that intercepts and reorders the conflicting hooks at runtime, surgically overriding only what needed to change without touching either plugin's source code.",
    result:
      "100% system stability restored. No more rendering failures. The client continued using both plugins without modification, with the compatibility layer transparently managing the conflict.",
    techStack: ["WordPress", "PHP", "Hooks/Filters", "Divi"],
    tags: ["featured", "wordpress"],
    client: "Agency Client",
    duration: "2 weeks",
    featured: true,
    order: 4,
  },

  // ── E-COMMERCE ────────────────────────────────────────────────────────────

  {
    slug: "baby-mint",
    title: "Baby Mint",
    tagline:
      "Peer-to-peer marketplace for sustainable parenting gear with Shippo shipping integration.",
    description:
      "A WooCommerce-based peer-to-peer marketplace for buying and selling pre-loved baby items. Features custom seller onboarding, Shippo API integration for multi-carrier shipping label generation, and marketplace-specific checkout logic.",
    problem:
      "Standard WooCommerce doesn't support peer-to-peer marketplace dynamics or multi-vendor shipping out of the box.",
    solution:
      "Extended WooCommerce with custom seller management, integrated the Shippo API for real-time shipping rates and label generation, and built custom checkout logic to handle per-seller transactions.",
    result:
      "A live marketplace processing 500+ shipping orders per month, with automated label generation reducing seller fulfillment time significantly.",
    techStack: ["WordPress", "PHP", "WooCommerce", "Shippo API", "JavaScript"],
    tags: ["ecommerce", "wordpress"],
    url: "https://app.baby-mint.com",
    client: "Baby Mint",
    duration: "2 months",
    featured: false,
    order: 5,
  },
  {
    slug: "magna-foodservice",
    title: "Magna Foodservice",
    tagline: "B2B wholesale catalog for a UK-based foodservice distributor.",
    description:
      "A B2B wholesale ordering platform for a UK foodservice company. Features custom WooCommerce trade account pricing, product configurator for bulk orders, and optimized database queries for a large product catalog.",
    problem:
      "The client's existing site was slow and couldn't handle their large product catalog or B2B pricing structures. WooCommerce's default architecture was insufficient.",
    solution:
      "Rebuilt with a custom theme, refactored WooCommerce logic for B2B trade accounts, optimized database queries with custom indexes, and added bulk order features specific to foodservice workflows.",
    result:
      "60% reduction in page load times, improved order flow for trade customers, and a stable platform the client team can manage independently.",
    techStack: [
      "WordPress",
      "PHP",
      "WooCommerce",
      "MySQL",
      "JavaScript",
      "CSS",
    ],
    tags: ["ecommerce", "wordpress"],
    url: "https://www.magnafoodservice.co.uk",
    client: "Magna Foodservice",
    duration: "6 weeks",
    featured: false,
    order: 6,
  },
  {
    slug: "the-meat-hub",
    title: "The Meat Hub",
    tagline: "High-volume halal meat delivery platform with WooCommerce.",
    description:
      "An e-commerce platform for a halal meat delivery business featuring custom delivery zone management, time-slot booking for delivery, and WooCommerce customization for perishable product ordering.",
    problem:
      "Standard WooCommerce lacked the delivery zone logic and time-slot booking needed for a perishable goods business.",
    solution:
      "Built custom delivery zone management with postcode lookup, integrated time-slot booking for delivery windows, and customized the WooCommerce checkout to support the business's operational constraints.",
    result:
      "Streamlined order management for the client team and improved customer experience with clear delivery scheduling.",
    techStack: ["WordPress", "PHP", "WooCommerce", "JavaScript", "MySQL"],
    tags: ["ecommerce", "wordpress"],
    client: "The Meat Hub",
    duration: "5 weeks",
    featured: false,
    order: 7,
  },
  {
    slug: "superhero-esim",
    title: "Superhero eSIM",
    tagline: "eSIM service provider platform for international mobile data.",
    description:
      "Full website creation for an eSIM service provider. Features product catalog for data plans, country-specific plan filtering, and WooCommerce integration for eSIM purchase and delivery.",
    problem:
      "The client needed a clean, conversion-optimized platform to sell eSIM plans across multiple countries with a seamless purchase flow.",
    solution:
      "Built with WordPress and Elementor, custom WooCommerce product types for eSIM plans, country filtering, and an optimized checkout flow.",
    result:
      "A live eSIM marketplace with a clean user experience and straightforward management for the client team.",
    techStack: ["WordPress", "PHP", "Elementor", "WooCommerce", "JavaScript"],
    tags: ["ecommerce", "wordpress"],
    url: "https://superhero.buzz",
    client: "Superhero eSIM",
    duration: "4 weeks",
    featured: false,
    order: 8,
  },

  // ── TRAVEL & BOOKING ──────────────────────────────────────────────────────

  {
    slug: "discover-north-pakistan",
    title: "Discover North Pakistan",
    tagline: "Tour booking platform for northern Pakistan travel packages.",
    description:
      "A travel booking platform featuring tour packages, itinerary pages, custom inquiry forms, and an admin panel for managing bookings and inquiries.",
    problem:
      "The client needed a professional platform to showcase and book their northern Pakistan tour packages online.",
    solution:
      "Built with WordPress and a custom theme, featuring detailed tour package pages, availability-based inquiry forms, and an admin booking management system.",
    result:
      "A professional travel platform generating consistent online inquiries and bookings for the client.",
    techStack: ["WordPress", "PHP", "JavaScript", "CSS", "MySQL"],
    tags: ["wordpress"],
    client: "Discover North Pakistan",
    duration: "5 weeks",
    featured: false,
    order: 9,
  },
  {
    slug: "gumaan-resorts",
    title: "Gumaan Resorts",
    tagline: "Luxury resort booking platform with availability management.",
    description:
      "A luxury resort website with room booking functionality, availability calendar, gallery showcase, and a custom backend for reservation management.",
    problem:
      "The resort needed an online presence that matched their luxury positioning and could handle direct bookings without third-party commission fees.",
    solution:
      "Built a premium WordPress site with custom booking forms, availability calendar integration, and a reservation management dashboard.",
    result:
      "Increased direct bookings and gave the resort a digital presence that matched their premium brand.",
    techStack: ["WordPress", "PHP", "JavaScript", "Elementor", "MySQL"],
    tags: ["wordpress"],
    client: "Gumaan Resorts",
    duration: "4 weeks",
    featured: false,
    order: 10,
  },

  // ── BUSINESS & CRM ────────────────────────────────────────────────────────

  {
    slug: "the-realty-networks",
    title: "The Realty Networks",
    tagline: "Custom CRM built into WordPress for real estate lead management.",
    description:
      "A custom CRM integrated into a WordPress real estate platform. Features property listing management, lead capture, agent assignment, and a full admin dashboard for tracking pipeline status.",
    problem:
      "The client's generic CRM didn't integrate with their WordPress property listing system, creating manual data entry and duplication.",
    solution:
      "Built a custom WordPress plugin that acts as a lightweight CRM — property listings sync with leads, agent dashboards show their pipeline, and status updates are managed from a custom admin interface.",
    result:
      "Eliminated manual data entry, gave agents visibility into their lead pipeline, and reduced admin overhead significantly.",
    techStack: [
      "WordPress",
      "PHP",
      "JavaScript",
      "MySQL",
      "AJAX",
      "Custom Post Types",
    ],
    tags: ["wordpress", "automation"],
    client: "The Realty Networks",
    duration: "6 weeks",
    featured: false,
    order: 11,
  },
  {
    slug: "trex-cinema",
    title: "Trex Cinema",
    tagline: "Movie theater platform with real-time showtime API integration.",
    description:
      "A cinema website with real-time showtime listings via a third-party API, seat selection interface, and online ticket booking for a local cinema chain.",
    problem:
      "The client's showtime data was managed in a third-party system, but they needed a branded website that reflected live scheduling.",
    solution:
      "Built a WordPress site with a custom plugin that pulls live showtime data from the cinema management API, displays it dynamically, and links to the booking flow.",
    result:
      "A real-time cinema platform that keeps showtime data synchronized without manual updates.",
    techStack: ["WordPress", "PHP", "REST API", "JavaScript", "AJAX", "CSS"],
    tags: ["wordpress"],
    client: "Trex Cinema",
    duration: "4 weeks",
    featured: false,
    order: 12,
  },

  // ── HEALTH, WELLNESS & EDUCATION ──────────────────────────────────────────

  {
    slug: "psych-scene",
    title: "Psych Scene",
    tagline: "Medical education LMS for psychiatry professionals.",
    description:
      "A medical education platform with LMS features — course management, membership gating, CPD tracking, and a resource library for psychiatry professionals.",
    problem:
      "The client needed a structured online learning environment for a professional medical audience with membership and content gating.",
    solution:
      "Built on WordPress with a custom LMS configuration, membership management, protected content areas, and a CPD progress tracking system.",
    result:
      "A reliable medical education platform serving a professional audience, with easy content management for the editorial team.",
    techStack: [
      "WordPress",
      "PHP",
      "LMS",
      "Membership Plugins",
      "JavaScript",
      "MySQL",
    ],
    tags: ["wordpress"],
    client: "Psych Scene",
    duration: "6 weeks",
    featured: false,
    order: 13,
  },
  {
    slug: "ranzcp-exams",
    title: "RANZCP Exams",
    tagline: "Online exam preparation platform for psychiatry certification.",
    description:
      "An online exam preparation platform for the Royal Australian and New Zealand College of Psychiatrists certification. Features question banks, timed mock exams, progress tracking, and detailed performance analytics.",
    problem:
      "The client needed a scalable exam platform with complex quiz logic and performance reporting for medical professionals.",
    solution:
      "Built on WordPress with a custom quiz engine, timed examination mode, per-user performance tracking, and analytics dashboards.",
    result:
      "A live exam preparation platform used by psychiatry candidates preparing for their certification.",
    techStack: [
      "WordPress",
      "PHP",
      "Quiz/LMS",
      "JavaScript",
      "MySQL",
      "Charts",
    ],
    tags: ["wordpress"],
    client: "RANZCP Exams",
    duration: "8 weeks",
    featured: false,
    order: 14,
  },
  {
    slug: "piers-thurston",
    title: "Piers Thurston",
    tagline: "Mindset transformation coaching platform.",
    description:
      "A premium coaching website for a mindset transformation coach, featuring course sales, one-on-one coaching booking, podcast integration, and a blog.",
    problem:
      "The client needed a premium digital home that could handle multiple revenue streams — courses, 1-1 coaching, and content — without feeling cluttered.",
    solution:
      "Built a clean, conversion-focused WordPress site with Elementor, integrated Cal.com for coaching bookings, WooCommerce for digital product sales, and a podcast player.",
    result:
      "A professional coaching platform that reflects the client's brand and drives bookings and course sales.",
    techStack: ["WordPress", "PHP", "Elementor", "WooCommerce", "JavaScript"],
    tags: ["wordpress"],
    url: "https://piersthurston.com",
    client: "Piers Thurston",
    duration: "4 weeks",
    featured: false,
    order: 15,
  },

  // ── AI & AUTOMATION ───────────────────────────────────────────────────────

  {
    slug: "basecamp-ai-extension",
    title: "Basecamp AI Assistant",
    tagline:
      "Chrome extension with OAuth2 and AI integration for Basecamp workflow automation.",
    description:
      "A Chrome extension that integrates AI assistance directly into the Basecamp project management interface. Features OAuth2 PKCE authentication, AI-powered task summarization, and context-aware suggestions.",
    problem:
      "Project teams using Basecamp needed AI assistance without leaving their workflow or exporting data to external tools.",
    solution:
      "Built a Chrome extension that authenticates via OAuth2 PKCE, reads the current Basecamp context, and surfaces AI-generated summaries, action items, and suggestions inline.",
    result:
      "A functional AI productivity layer for Basecamp teams, with secure authentication and contextual AI integration.",
    techStack: [
      "Chrome Extensions",
      "JavaScript",
      "OAuth2 PKCE",
      "OpenAI API",
      "Basecamp API",
    ],
    tags: ["automation", "ai"],
    client: "Internal / Open Source",
    duration: "3 weeks",
    featured: false,
    order: 16,
  },

  // ── RESTORATION & OTHER ───────────────────────────────────────────────────

  {
    slug: "defy-wheels",
    title: "Defy Wheels",
    tagline:
      "Vehicle wheel recommendation platform with fitment API integration.",
    description:
      "A WordPress-based wheel and tire e-commerce site with a vehicle fitment API that filters compatible wheels based on the user's year/make/model selection.",
    problem:
      "The client needed an accurate vehicle compatibility filter so customers could find wheels that fit their specific vehicle without guesswork.",
    solution:
      "Integrated a vehicle fitment API into a WooCommerce store, building a custom year/make/model selector that dynamically filters the product catalog to show only compatible wheels.",
    result:
      "Reduced customer support volume related to fitment questions and improved conversion by helping customers find compatible products faster.",
    techStack: [
      "WordPress",
      "PHP",
      "WooCommerce",
      "Vehicle Fitment API",
      "JavaScript",
    ],
    tags: ["ecommerce", "wordpress"],
    client: "Defy Wheels",
    duration: "4 weeks",
    featured: false,
    order: 17,
  },
  {
    slug: "ni-drip-central",
    title: "NI Drip Central",
    tagline: "Full site restoration from backup for a UK electronics retailer.",
    description:
      "Emergency restoration of a UK-based electronics retail site from a corrupted state. Recovered from backup, resolved database corruption, re-established all plugins and theme configurations, and stabilized the environment.",
    problem:
      "The site went down after a failed hosting migration, with a corrupted database and missing media files.",
    solution:
      "Performed forensic backup recovery, rebuilt the database to a consistent state, recovered missing media, resolved all plugin conflicts introduced during migration, and hardened the hosting environment.",
    result:
      "Full site restoration with zero data loss. Client was back online within 48 hours of engagement.",
    techStack: ["WordPress", "PHP", "MySQL", "cPanel", "SSH", "rsync"],
    tags: ["wordpress"],
    client: "NI Drip Central",
    duration: "48 hours",
    featured: false,
    order: 18,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export const getProjectBySlug = (slug: string) =>
  projects.find((p) => p.slug === slug);
