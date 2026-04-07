# AGENTS.md

<!-- BEGIN:nextjs-agent-rules -->

## Important: Next.js 16 Breaking Changes

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->

## Project Overview

Personal portfolio website built with Next.js 16 (App Router).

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

## Key Directories

```
src/
  app/           # App Router pages and layouts
    __tests__/   # Tests colocated with app routes
    globals.css  # Global styles (Tailwind imports)
    layout.tsx   # Root layout
    page.tsx     # Home page
public/          # Static assets (images, fonts, favicons)
```

## Path Aliases

- `@/*` maps to `./src/*` (configured in tsconfig.json)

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
- Server Components by default. Add `"use client"` only when client interactivity is needed.

## Do-Nots

- Do NOT use the Pages Router. This project uses App Router exclusively.
- Do NOT install `moment`, `lodash`, or `jQuery`. Use native APIs or lightweight alternatives.
- Do NOT use `any` type. Use `unknown` and narrow, or define proper types.
- Do NOT commit `.env.local` or any file matching `.env*` (except `.env.example`).
- Do NOT modify `next-env.d.ts` (auto-generated).
- Do NOT use `require()`. Use ESM `import` exclusively.
- Do NOT bypass ESLint or Prettier (`// eslint-disable`, `// prettier-ignore`) without a comment explaining why.
