# Technical Architecture — Harmony TCM Website

Updated: 2026-04-12

## 1. System Overview (Current & Future State)
Currently (Phase 1), this project is a frontend-only SPA (single-page application) built with React and Vite. Routing is handled client-side and deployments require SPA rewrite rules.

However, the architecture is currently transitioning to a **Turborepo Next.js Monorepo** (Phase 2). This will allow Harmony TCM to serve as the marketing frontend while sharing code (UI, Auth, Billing) with an ecosystem of 8 proprietary B2B SaaS products built in the same repository.

**Phase 1 (Current Static Architecture):**
```mermaid
graph TD
  A["Browser"] --> B["Vite-built Static Assets"]
  B --> C["React App"]
  C --> D["React Router (Pages)"]
  C --> E["Tailwind CSS (Styling)"]
  C --> F["Framer Motion (Animation)"]
  C --> G["Lucide React (Icons)"]
```

**Phase 2 (Target Monorepo Architecture):**
```text
harmony-saas-monorepo/
├── apps/
│   ├── harmony-tcm/         # The Marketing Site (Migrated to Next.js)
│   ├── aura-scheduler/      # SaaS: Booking & EHR
│   ├── zencontent/          # SaaS: Headless CMS
│   └── clinic-hub/          # The Central SSO Dashboard
├── packages/
│   ├── ui/                  # Shared React components (Tailwind/Radix)
│   ├── database/            # Supabase schemas (PostgreSQL + RLS)
│   ├── billing/             # Shared Stripe logic
│   └── config/              # Shared ESLint, TSConfig
└── turbo.json               # Turborepo configuration
```
*Note: Detailed architectural designs for the individual SaaS products and the Shared Core can be found in the `/docs/saas/` directory.*

## 2. Tech Stack
- React 18 + TypeScript
- Vite (build/dev server)
- Tailwind CSS (design tokens and layout)
- React Router DOM (routing)
- Framer Motion (motion and scroll-based effects)
- Lucide React (icons)
- Optional utilities: clsx + tailwind-merge (`cn` helper)

## 3. Routing
Routes are defined in [App.tsx](../src/App.tsx).
- `/` → Home
- `/services` → Services (supports anchors like `#acupuncture`)
- `/about` → About
- `/contact` → Contact & booking form

## 4. Project Structure
Key folders:
- `src/pages/` — route-level pages
- `src/components/` — shared layout and UI pieces
- `src/lib/` — small utilities (`cn`)

Key files:
- [Layout.tsx](../src/components/Layout.tsx) — global layout + noise overlay + custom cursor
- [CustomCursor.tsx](../src/components/CustomCursor.tsx) — desktop-only cursor enhancement
- [tailwind.config.js](../tailwind.config.js) — tokens (colors, fonts)
- [index.css](../src/index.css) — global base styles

## 5. Styling & Design Tokens
Tokens are defined in Tailwind config:
- Colors: `sage`, `beige`, `charcoal`, `gold` (and light/dark variants)
- Fonts: `serif` (“Playfair Display”), `sans` (“Inter”)

## 6. Animation & Motion
- Framer Motion is used for:
  - section entrance transitions
  - marquee animation on Home
  - scroll-based parallax (Home hero)
- Principle: motion supports hierarchy and mood; it should not block reading or navigation.

## 7. Images
Pages use image URLs from Trae’s text-to-image endpoint. This is convenient for demos, but for production consider:
- generating final images once and hosting them in `public/` or a CDN
- keeping file sizes reasonable and ensuring reliable caching

## 8. Deployment Considerations (SPA)
Because this is a client-routed SPA, deployments must rewrite all routes to `index.html`:
- Vercel: [vercel.json](../vercel.json)
- Netlify: [public/_redirects](../public/_redirects)

See [DEPLOYMENT.md](./DEPLOYMENT.md) for step-by-step publishing instructions.
