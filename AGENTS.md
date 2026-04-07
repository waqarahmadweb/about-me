# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

## Important: Next.js 16 Breaking Changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project Overview

Personal portfolio website for Waqar Ahmad (waqarahmad.dev) — serves as resume, portfolio, client acquisition, and professional brand hub. Built with Next.js 16 App Router. All pages are statically generated.

## Tech Stack

- **Framework**: Next.js 16.2.2 (App Router, `src/` directory)
- **Language**: TypeScript 5.9 (strict mode)
- **Styling**: Tailwind CSS v4 (via PostCSS plugin)
- **React**: 19.2.4
- **Package Manager**: pnpm 10.x
- **Node**: 22.x
- **Linting**: ESLint 9 (flat config) with next/core-web-vitals + typescript
- **Formatting**: Prettier 3.x with eslint-config-prettier
- **Testing**: Vitest 4.x + React Testing Library
- **Git Hooks**: Husky 9 + lint-staged

**Runtime dependencies added:**

- `clsx` + `tailwind-merge` — conditional class merging via `cn()` in `@/lib/utils`
- `zod` — server-side form validation in Server Actions
- `resend` — email delivery for the contact form Server Action

## Key Directories

```
src/
  app/                        # App Router pages and layouts
    layout.tsx                # Root layout — metadata, fonts, dark mode class
    page.tsx                  # Home page (/)
    about/page.tsx            # /about
    projects/page.tsx         # /projects
    projects/[slug]/page.tsx  # /projects/[slug] — static via generateStaticParams
    services/page.tsx         # /services
    contact/page.tsx          # /contact
    resume/page.tsx           # /resume
    not-found.tsx             # Custom 404
    sitemap.ts                # Dynamic sitemap
    robots.ts                 # robots.txt
    globals.css               # Design tokens, base styles, animations
    __tests__/                # Tests colocated with app routes
  components/
    layout/                   # Header, Footer, MobileMenu, ThemeProvider
    ui/                       # Button, Badge, Card, SectionHeading, Container, AnimatedCounter
    sections/                 # Page-specific section components
      hero/                   # Hero section
      about/                  # Timeline, SkillsGrid, PhilosophyCards
      projects/               # ProjectCard, ProjectFilter, ProjectGrid, ProjectDetail
      services/               # ServiceCard, WorkflowSteps, EngagementModels
      testimonials/           # TestimonialCard, TestimonialCarousel
      contact/                # ContactForm, SocialLinks
      resume/                 # ResumeTimeline, SkillBars, DownloadResume
      stats/                  # StatsBar
  data/                       # All site content as typed TypeScript files
    site-config.ts            # Site-wide constants (URL, author, social links)
    navigation.ts             # navLinks[] and socialLinks[] arrays
    profile.ts                # Bio, stats, interests, philosophy
    skills.ts                 # Skills[] with categories and proficiency
    experience.ts             # Work history timeline
    education.ts              # Education + continuous learning
    projects.ts               # 18 projects with slugs, tags, problem/solution/result
    services.ts               # 7 services, workflowSteps, engagementModels
    testimonials.ts           # 5 client testimonials
  lib/
    utils.ts                  # cn() helper (clsx + tailwind-merge), slugify, formatDate
    metadata.ts               # createMetadata() helper for per-page SEO
    actions/
      contact.ts              # Server Action: validates with Zod, sends via Resend
  types/
    index.ts                  # All shared interfaces: Project, Service, Skill, Experience, etc.
  hooks/
    useInView.ts              # Intersection Observer for scroll-triggered animations
    useMediaQuery.ts          # Responsive breakpoint detection
public/
  og-default.png              # Default Open Graph image (1200×630)
  images/
    projects/                 # Project screenshots as .webp files
```

## Path Aliases

- `@/*` maps to `./src/*` (configured in tsconfig.json)

## Environment Variables

Defined in `.env.example`. Required at runtime:

| Variable               | Purpose                                       |
| ---------------------- | --------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL (`https://waqarahmad.dev`) |
| `RESEND_API_KEY`       | Email delivery for contact form               |
| `CONTACT_EMAIL`        | Destination inbox for contact form            |
| `NEXT_PUBLIC_CAL_LINK` | Cal.com booking URL                           |

## Design System

**Theme:** Dark & minimal. Dark mode only — no light mode toggle.

**Color tokens** (defined in `globals.css` `@theme inline`):

- Surfaces: `--color-surface-0` (#080808) through `--color-surface-4` (#282828)
- Text: `--color-text-primary` (#ededed), `--color-text-secondary` (#a1a1a1), `--color-text-muted` (#666)
- Borders: `--color-border` (#222), `--color-border-subtle` (#1a1a1a)
- Brand primary: teal/cyan — `--color-teal-500` (`oklch(0.65 0.15 192)`)
- Brand accent: amber — `--color-amber-500` (`oklch(0.75 0.16 75)`)

**Typography:** Geist Sans (`--font-sans`) for body/headings. Geist Mono (`--font-mono`) for tech badges, code, and stat numbers.

**Animations:** Scroll-triggered via `useInView` hook (Intersection Observer). CSS keyframes in `globals.css`: `fade-up`, `fade-in`, `slide-in-right`. Always respect `prefers-reduced-motion`.

## Content Architecture

All site content lives in `src/data/*.ts` as typed TypeScript arrays/objects — no CMS, no MDX, no external fetch at build time. This means:

- All pages are **fully static** (`output: 'export'` compatible)
- To add/edit content, edit the relevant data file and redeploy
- `/projects/[slug]` uses `generateStaticParams()` sourced from `projects.ts`
- The `Project` type requires `slug`, `problem`, `solution`, `result` — fill all fields

## Commands

| Command             | Purpose                        |
| ------------------- | ------------------------------ |
| `pnpm dev`          | Start dev server               |
| `pnpm build`        | Production build               |
| `pnpm lint`         | Run ESLint                     |
| `pnpm lint:fix`     | Run ESLint with auto-fix       |
| `pnpm format`       | Format all files with Prettier |
| `pnpm format:check` | Check formatting (CI)          |
| `pnpm test`         | Run Vitest (watch mode)        |
| `pnpm test:run`     | Run Vitest once                |

## Conventions

- Use **named exports** for components; default export only for page/layout files (Next.js requirement).
- File naming: `kebab-case` for directories and non-component files; `PascalCase.tsx` for component files (e.g., `Button.tsx`).
- All components are TypeScript (`.tsx`). No `.jsx` files.
- Tests use the pattern `*.test.tsx` and live in `__tests__/` directories colocated with their source.
- Imports use the `@/` alias for anything under `src/`.
- CSS: Use Tailwind utility classes. Avoid custom CSS except in `globals.css`.
- Server Components by default. Add `"use client"` only for: ThemeProvider, Header (uses `usePathname` + `useState`), MobileMenu, ContactForm, TestimonialCarousel, ProjectFilter, AnimatedCounter, DownloadResume, and hooks.
- Use `cn()` from `@/lib/utils` for all conditional class merging — never string concatenation.
- Use `interface` over `type` for object shapes (per CLAUDE.md). All shared types live in `@/types/index.ts`.

## Do-Nots

- Do NOT use the Pages Router. This project uses App Router exclusively.
- Do NOT install `moment`, `lodash`, or `jQuery`. Use native APIs or lightweight alternatives.
- Do NOT install UI component libraries (shadcn, Radix, MUI, etc.) — build lean custom components.
- Do NOT add framer-motion or GSAP — use CSS transitions and the `useInView` hook for animations.
- Do NOT use `any` type. Use `unknown` and narrow, or define proper types.
- Do NOT commit `.env.local` or any file matching `.env*` (except `.env.example`).
- Do NOT modify `next-env.d.ts` (auto-generated).
- Do NOT use `require()`. Use ESM `import` exclusively.
- Do NOT bypass ESLint or Prettier (`// eslint-disable`, `// prettier-ignore`) without a comment explaining why.
- Do NOT add content directly to page files — put it in the appropriate `src/data/*.ts` file instead.
