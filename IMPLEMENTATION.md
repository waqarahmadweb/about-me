# Implementation Roadmap

History of the first build. Some parts, such as testimonials and skill bars, were removed later.

## Phase 1: Foundation

### Step 1 — Types & Utilities

- [x] Create `src/types/index.ts` with all TypeScript interfaces (Project, Service, Testimonial, Experience, Education, Skill, etc.)
- [x] Create `src/lib/utils.ts` with `cn()` helper (clsx + tailwind-merge)
- [x] Create `src/lib/metadata.ts` with shared metadata generation helpers

### Step 2 — Design Tokens & Layout Config

- [x] Rewrite `src/app/globals.css` with full dark & minimal design system (colors, surfaces, borders, spacing)
- [x] Update `src/app/layout.tsx` with site metadata, font config, dark mode class, and root structure
- [x] Create `src/data/site-config.ts` with site-wide constants (URLs, social links, metadata defaults)
- [x] Create `src/data/navigation.ts` with nav link definitions

### Step 3 — Content Data Files

- [x] Create `src/data/profile.ts` — core identity, bio, contact info
- [x] Create `src/data/skills.ts` — tech skills categorized with proficiency
- [x] Create `src/data/experience.ts` — work history timeline entries
- [x] Create `src/data/education.ts` — education entries
- [x] Create `src/data/projects.ts` — all ~20+ projects with slugs, tags, descriptions, tech stacks
- [x] Create `src/data/services.ts` — service offerings with descriptions and pricing
- [x] Create `src/data/testimonials.ts` — client testimonials

---

## Phase 2: Layout Shell

### Step 4 — Theme System

- [x] Create `src/components/layout/ThemeProvider.tsx` — dark-only provider (no toggle needed per design spec)
- [x] ~~Create `src/components/layout/ThemeToggle.tsx`~~ — skipped (dark mode only, no light mode)
- [x] ~~Create `src/hooks/useTheme.ts`~~ — skipped (dark mode only)

### Step 5 — Header & Navigation

- [x] Create `src/components/layout/Header.tsx` — sticky nav with logo, links, "Book a Call" CTA
- [x] Create `src/components/layout/MobileMenu.tsx` — full-screen mobile nav overlay

### Step 6 — Footer & Base UI

- [x] Create `src/components/layout/Footer.tsx` — social links, quick nav, copyright
- [x] Create `src/components/ui/Container.tsx` — max-width + padding wrapper
- [x] Create `src/components/ui/SectionHeading.tsx` — consistent section title + subtitle
- [x] Create `src/components/ui/Button.tsx` — primary, secondary, ghost variants
- [x] Create `src/components/ui/Badge.tsx` — tech stack badges
- [x] Create `src/components/ui/Card.tsx` — reusable card with hover effects

### Step 7 — Wire Layout Together

- [x] Update `layout.tsx` to include ThemeProvider, Header, Footer
- [x] Create `src/app/not-found.tsx` — custom 404 page

---

## Phase 3: Home Page ✅

### Step 8 — Hero Section

- [x] Create `src/components/sections/hero/Hero.tsx` — name, title, bio, CTAs, social icons, availability badge

### Step 9 — Stats & Services

- [x] Create `src/components/sections/stats/StatsBar.tsx` — animated counter bar
- [x] Create `src/components/ui/AnimatedCounter.tsx` — number animation on scroll (IntersectionObserver, ease-out cubic, reduced-motion aware)
- [x] Create `src/components/sections/services/ServiceCard.tsx` — individual service card with icon, tagline, stack badges
- [x] Build services preview section on home page (6 of 7 services shown)

### Step 10 — Projects & Testimonials

- [x] Create `src/components/sections/projects/ProjectCard.tsx` — project preview card with featured indicator, tech stack, case study link
- [x] Create `src/components/sections/projects/ProjectGrid.tsx` — responsive 2-column grid layout
- [x] Create `src/components/sections/testimonials/TestimonialCard.tsx` — individual testimonial with quote icon, author, platform
- [x] Create `src/components/sections/testimonials/TestimonialCarousel.tsx` — auto-rotating carousel with prev/next, dot indicators, pause on hover

### Step 11 — Compose Home Page

- [x] Build CTA section (inline in page.tsx — "Let's Build Something Together")
- [x] Compose `src/app/page.tsx` from all sections: Hero, Stats, Services, Projects, Testimonials, CTA
- [x] Update `src/app/__tests__/page.test.tsx` to match new home page structure (6 tests)
- [x] Add IntersectionObserver + matchMedia mocks to `vitest.setup.ts`

---

## Phase 4: Interior Pages ✅

### Step 12 — About Page

- [x] Create `src/components/sections/about/Timeline.tsx` — alternating career timeline with achievements and tech badges
- [x] Create `src/components/sections/about/SkillsGrid.tsx` — 7-category grid with proficiency dots (3-col responsive)
- [x] Create `src/components/sections/about/PhilosophyCards.tsx` — philosophy quote + 4 interest cards
- [x] Compose `src/app/about/page.tsx` with bio, timeline, skills, philosophy, interests + SEO metadata

### Step 13 — Projects Pages

- [x] Create `src/components/sections/projects/ProjectFilter.tsx` — client-side tag filter (7 tags: all, featured, fullstack, wordpress, ecommerce, ai, automation)
- [x] Create `src/components/sections/projects/ProjectDetail.tsx` — full case study layout with problem/solution/result cards
- [x] Compose `src/app/projects/page.tsx` with filter + grid + SEO metadata
- [x] Compose `src/app/projects/[slug]/page.tsx` with generateStaticParams + generateMetadata + detail layout

### Step 14 — Services Page

- [x] Create `src/components/sections/services/WorkflowSteps.tsx` — 7-step alternating visual workflow
- [x] Create `src/components/sections/services/EngagementModels.tsx` — 3-card pricing/engagement layout
- [x] Compose `src/app/services/page.tsx` with all 7 service cards, workflow, engagement models, CTA

### Step 15 — Contact Page

- [x] Create `src/lib/actions/contact.ts` — Server Action with Zod validation + Resend email delivery
- [x] Create `src/components/sections/contact/ContactForm.tsx` — form with useActionState, field validation, success/error states
- [x] Create `src/components/sections/contact/SocialLinks.tsx` — 4 social platform links with icons
- [x] Compose `src/app/contact/page.tsx` with form, Cal.com booking card, direct contact info, social links

### Step 16 — Resume Page

- [x] Create `src/components/sections/resume/ResumeTimeline.tsx` — vertical timeline with responsibilities, achievements (★), tech badges
- [x] Create `src/components/sections/resume/SkillBars.tsx` — progress bar visualization grouped by category
- [x] Create `src/components/sections/resume/DownloadResume.tsx` — print/save PDF button (client component)
- [x] Compose `src/app/resume/page.tsx` with timeline, skills, education, continuous learning, download
- [x] Print stylesheet already in globals.css (from Phase 2)

---

## Phase 5: SEO & Polish ✅

### Step 17 — SEO

- [x] Create `src/app/sitemap.ts` — dynamic sitemap
- [x] Create `src/app/robots.ts` — robots.txt
- [x] Create JSON-LD component for structured data (Person, WebSite, Service, Review)
- [x] Add per-page metadata to all pages
- [x] Create static OG image in `public/og-default.png`

### Step 18 — Animations & Scroll Effects

- [x] Create `src/hooks/useInView.ts` — Intersection Observer hook
- [x] Create `src/hooks/useMediaQuery.ts` — responsive breakpoint detection
- [x] Add scroll-triggered fade-up animations to all sections
- [x] Add hover effects and transitions
- [x] Respect `prefers-reduced-motion`

### Step 19 — Responsive Testing & Accessibility

- [x] Test all pages at mobile (375px), tablet (768px), desktop (1440px)
- [x] Audit focus states, contrast ratios, screen reader support
- [x] Fix any layout/accessibility issues

### Step 20 — Final Verification

- [x] Run `pnpm lint` and `pnpm format:check`
- [x] Run `pnpm test:run`
- [x] Run `pnpm build` — ensure clean production build
- [ ] Manual smoke test of all pages and interactions

---

## Phase 6: Deploy (Manual)

### Step 21 — Go Live

- [ ] Push to GitHub as `waqarahmadweb/about-me`
- [ ] Connect repo to Vercel
- [ ] Configure the domain DNS
- [ ] Set environment variables (RESEND_API_KEY, CONTACT_EMAIL, etc.)
- [ ] Submit sitemap to Google Search Console

---

## Future Phases

### Phase 7 — Blog & Content (Post-Launch)

- [ ] Add MDX blog support (`src/app/blog/`, `src/content/posts/`)
- [ ] Expanded project case studies with screenshots
- [ ] Dynamic OG images via `next/og`

### Phase 8 — Growth (Later)

- [ ] View Transitions API for page navigation
- [ ] RSS feed
- [ ] "Now" page (what I'm currently working on)
- [ ] Analytics dashboard
