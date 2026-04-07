# CLAUDE.md

Instructions for Claude Code AI assistant working on this project.

@AGENTS.md

## Reference Library

The `.agent/` folder contains skills (reference guides) and workflows (procedures).
See `.agent/ARCHITECTURE.md` for a full index.

- **Skills**: Read `.agent/skills/<name>/SKILL.md` when working in that domain
- **Workflows**: Follow `.agent/workflows/<name>.md` when the user invokes `/brainstorm`, `/create`, `/debug`, `/deploy`, `/enhance`, `/plan`, `/test`, or `/ui-ux-pro-max`
- **Design system search**: `python .agent/.shared/ui-ux-pro-max/scripts/search.py "<keywords>" --design-system`

## Workflow

1. Before writing code, read the relevant Next.js 16 docs in `node_modules/next/dist/docs/`.
2. Run `pnpm lint` and `pnpm format:check` before considering a task done.
3. Run `pnpm test:run` after modifying any component that has tests.
4. When creating a new route, always include a corresponding test file.
5. All site content goes in `src/data/*.ts` — never hardcode content in page or component files.
6. Copy `.env.example` to `.env.local` and fill in values before running locally.

## Code Style

- Follow Prettier config (`.prettierrc`). Do not manually format.
- Use `interface` over `type` for object shapes, unless a union/intersection is needed.
- Prefer `const` arrow functions for non-page components:
  ```tsx
  export const Button = ({ label }: ButtonProps) => { ... };
  ```

## Commit Messages

- Use conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`, `chore:`
- Keep the subject line under 72 characters.
