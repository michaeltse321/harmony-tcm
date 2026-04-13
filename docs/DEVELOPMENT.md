# Development Guide — Harmony TCM

Updated: 2026-04-12

## 1. Requirements
- Node.js (project currently runs with Node v24 in the sandbox)
- pnpm

## 2. Install
```bash
pnpm install
```

## 3. Run Locally
```bash
pnpm dev
```

Open the dev server URL shown in the terminal (typically `http://localhost:5173/`).

## 4. Useful Commands
From [package.json](../package.json):
- `pnpm dev` — start dev server
- `pnpm build` — typecheck + production build to `dist/`
- `pnpm preview` — serve the built app locally
- `pnpm lint` — run ESLint
- `pnpm check` — TypeScript check (no emit)

## 5. Where to Make Changes
- Pages: [src/pages/](../src/pages/)
- Shared layout: [Layout.tsx](../src/components/Layout.tsx)
- Navigation: [Navbar.tsx](../src/components/Navbar.tsx)
- Footer: [Footer.tsx](../src/components/Footer.tsx)
- Global CSS: [index.css](../src/index.css)
- Design tokens: [tailwind.config.js](../tailwind.config.js)

## 6. Adding a New Page
1. Create a page file in `src/pages/` (e.g. `Faq.tsx`)
2. Add a route in [App.tsx](../src/App.tsx)
3. Add a navigation link if needed in [Navbar.tsx](../src/components/Navbar.tsx)
4. If deploying, ensure SPA rewrite rules remain in place (see [DEPLOYMENT.md](./DEPLOYMENT.md))

## 7. Code Style Expectations
- Keep components small and focused.
- Prefer composition over props explosion.
- Keep layout and motion consistent with [DESIGN.md](./DESIGN.md).

## 8. Documentation Maintenance

Documentation is treated as a first-class citizen in this project. As the codebase evolves, you **must** ensure the documentation stays perfectly in sync:

1. **Agent Skills (`/docs/skills/`)**: If you introduce a new library, change a major pattern (e.g., switching from `useEffect` to a custom hook for data fetching), or define a new architectural standard, you must create or update the corresponding markdown file in the `skills` directory using the Anthropic Agent Skill YAML format. This ensures AI agents have the correct context for future tasks.
2. **Developer Tutorials (`/docs/tutorials/`)**: Whenever the core technology stack changes, update the comprehensive tutorials to reflect both the project-specific usage and the technology overview.
3. **Core Docs (`PRD`, `ARCHITECTURE`, `DESIGN`)**: Any feature additions, structural shifts, or visual identity changes must be reflected in the core documentation files immediately.
4. **Pull Requests**: A PR that changes core functionality or architecture without updating the corresponding `docs/` is considered incomplete.
