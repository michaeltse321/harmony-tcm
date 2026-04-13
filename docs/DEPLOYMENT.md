# Deployment Guide — Harmony TCM

Updated: 2026-04-12

This is a React Router SPA. When deployed, the server must rewrite all routes to `/index.html` so direct visits to `/about` or `/services` do not 404.

## 1. Build
```bash
pnpm install
pnpm build
```

Output directory: `dist/`

## 2. Publish via Vercel (Recommended)
1. Push your repo to GitHub.
2. In Vercel: “New Project” → import the repo.
3. Framework preset: Vite (auto-detected)
4. Build command: `pnpm build`
5. Output directory: `dist`

SPA routing:
- Vercel rewrite rules are already included in [vercel.json](../vercel.json).

## 3. Publish via Netlify
Option A — Drag and drop:
1. Run `pnpm build`
2. Drag `dist/` into Netlify Drop

Option B — Git-based deploy:
1. Build command: `pnpm build`
2. Publish directory: `dist`

SPA routing:
- Netlify rewrite rules are already included in [public/_redirects](../public/_redirects).

## 4. Custom Domain
Both Vercel and Netlify support:
- free HTTPS certificates
- apex and subdomain routing (`example.com`, `www.example.com`)

## 5. Production Notes
- Consider replacing AI-generated remote images with locally hosted assets for reliability and performance.
- Verify mobile performance and accessibility before going live.
