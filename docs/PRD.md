# Product Requirements Document (PRD) — Harmony TCM Website

Updated: 2026-04-12

## 1. Product Overview
Harmony TCM is a premium, web-and-mobile friendly marketing website for a Traditional Chinese Medicine (TCM) clinic.
- Purpose: educate visitors on key TCM modalities, communicate trust and calm, and convert visitors into appointment requests.
- Audience: people seeking holistic care (pain management, stress relief, preventative wellness) and those exploring alternatives to conventional medicine.

## 2. Goals and Non-Goals
### Goals
- Present a high-end, memorable brand experience that signals safety, warmth, and credibility.
- Make it effortless to understand treatments and request an appointment.
- Deliver an outstanding mobile experience (thumb-friendly, readable typography, fast interactions).

### Non-Goals (current scope)
- No patient portal, payments, or insurance verification.
- No persistent backend storage of appointment requests (form simulates success for demo).

## 3. Core Pages and Features
### Pages
1. Home (`/`)
   - Cinematic hero with parallax imagery
   - TCM philosophy section (Yin & Yang)
   - Services preview + CTA to booking
2. Services (`/services`)
   - Editorial layout with “sticky” imagery on desktop
   - Per-modality sections (anchors): acupuncture, herbs, cupping, tui na
   - CTA to booking
3. About (`/about`)
   - Clinic philosophy + practitioner credibility
   - Clinic environment imagery grid
4. Contact & Booking (`/contact`)
   - Clinic details + hours
   - Appointment request form (demo submission)

### Key UX Requirements
- Responsive layout across mobile, tablet, desktop.
- Accessible navigation with clear CTAs.
- Smooth motion that enhances (not distracts from) readability.
- Touch-friendly spacing and controls on mobile.

## 4. User Journeys
### Journey A — “I have a pain problem”
1. Land on Home and see a clear value proposition
2. Open Services and scan benefits
3. Click “Book” → submit appointment request

### Journey B — “I’m researching”
1. Land on Home → read Yin & Yang philosophy
2. Go to About to assess credibility
3. Go to Contact for location/hours and booking

```mermaid
graph TD
  A["Landing (Home)"] --> B{"Intent"}
  B --> C["Explore Services"]
  B --> D["Read About / Credibility"]
  C --> E["Contact / Booking"]
  D --> E
  E --> F["Submit Appointment Request (Demo)"]
```

## 5. Content & Tone
- Tone: calm, confident, minimal, refined.
- Copy should avoid medical guarantees; use supportive language (“may help”, “commonly used for”).
- Images: wabi-sabi natural textures, bamboo, stone, ceramic, warm light; no “stock-photo” vibes.

## 6. Visual and Interaction Requirements (High-Level)
- Colors: sage / beige / charcoal with restrained gold accents.
- Typography: classic serif headlines + modern sans body.
- Motion: slow reveals, subtle parallax, editorial transitions.
- Desktop-only premium cursor; fallback to normal cursor on touch devices.

## 7. Success Criteria
- Users can clearly answer: “What do you offer?”, “Is this trustworthy?”, and “How do I book?”
- Mobile usability: no horizontal scroll, readable text, tappable buttons.
- Lighthouse targets (guideline): strong performance and accessibility for a marketing site.

## 8. SEO, Optimization & Best Practices

To ensure Harmony TCM ranks well in search engines and delivers a lightning-fast user experience, the following best practices must be strictly implemented:

### Search Engine Optimization (SEO)
- **Semantic HTML5:** Use proper landmark tags (`<main>`, `<section>`, `<nav>`, `<footer>`) and maintain a logical heading hierarchy (`<h1>` down to `<h4>`).
- **Meta & Open Graph Tags:** Implement descriptive `<title>` and `<meta name="description">` tags for each page, alongside Open Graph (`og:`) tags for rich social sharing.
- **Image Alt Text:** All images must have descriptive `alt` attributes to ensure search engines understand visual context.
- **Sitemap & Robots:** Provide a `sitemap.xml` and `robots.txt` upon production deployment to guide search engine crawlers.

### Performance Optimization
- **Image Optimization:** Serve modern image formats (WebP/AVIF) where possible, and use native `loading="lazy"` for images below the fold to improve Initial Load Time and Core Web Vitals.
- **Code Splitting:** Utilize Vite's dynamic imports and Rollup's manual chunks to split vendor dependencies (React, Framer Motion) from application code, reducing the main bundle size.
- **Font Optimization:** Preload critical fonts (like the primary Serif font) and use `font-display: swap` to prevent invisible text during loading.
- **Animation Performance:** Restrict Framer Motion animations to hardware-accelerated CSS properties (`transform` and `opacity`) to avoid expensive layout recalculations.

### Accessibility (a11y) Best Practices
- **ARIA Attributes:** Ensure all icon-only buttons (via Lucide React) include `aria-label` attributes, and decorative icons have `aria-hidden="true"`.
- **Keyboard Navigation:** Ensure the entire site, especially the navigation menu and contact form, is fully navigable via the `Tab` key with visible focus states (`focus:ring`).
- **Contrast Ratios:** Maintain WCAG AA compliant color contrast ratios between text (e.g., `stone-900`, `stone-600`) and backgrounds (`stone-50`).

### Development Best Practices
- **Strict Typing:** Enforce strict TypeScript interfaces for all components to prevent runtime errors.
- **Utility-First Styling:** Use Tailwind CSS exclusively to keep the stylesheet minimal, as Tailwind purges all unused CSS classes in production.
- **State Management:** Use Zustand for global state rather than React Context to prevent unnecessary component re-renders.

## 9. Documentation & Knowledge Management

As the project scales, maintaining a single source of truth is critical for developer velocity and AI agent accuracy.

- **Agent Skills (`/docs/skills/`):** All architectural decisions, coding patterns, and library usages must be documented as "Skills" following the Anthropic Agent Skill format (YAML frontmatter + instructions + examples). AI agents must read these before generating code.
- **Developer Tutorials (`/docs/tutorials/`):** Comprehensive, human-readable tutorials must be maintained for onboarding new developers to the stack (React, TypeScript, Tailwind, Framer Motion, Zustand, etc.).
- **Living Documentation:** Any time a new library is added, a major architectural shift occurs, or a new UI pattern is established, the corresponding files in the `/docs` directory (including this PRD, Architecture, Skills, and Tutorials) **must** be updated simultaneously in the same pull request. Documentation is treated as production code.

## 10. Analytics & Tracking
To measure the success of the site against our goals, the following tracking mechanisms should be considered for implementation prior to launch:
- **Page Views & Bounce Rate:** Tracked via privacy-focused analytics (e.g., Fathom or Plausible) to ensure the cinematic hero section is retaining users.
- **Conversion Tracking:** Event tracking on the "Book Consultation" button and the final form submission to measure the primary KPI.
- **Scroll Depth:** Tracking how far users scroll on the `/services` and `/about` pages to ensure the editorial layout is engaging.

## 11. Risks & Mitigations
- **Risk:** Heavy animations (Framer Motion + Custom Cursor) cause jank or battery drain on low-end mobile devices.
  - **Mitigation:** The custom cursor is strictly disabled on touch devices. Framer Motion animations are restricted to hardware-accelerated `transform` and `opacity` properties.
- **Risk:** SPA architecture harms SEO indexing.
  - **Mitigation:** Ensure semantic HTML and proper `vercel.json` / `_redirects` fallback routing is in place. If SEO becomes a bottleneck, consider migrating to Server-Side Rendering (SSR) via Vite or a framework like Next.js in V2.
- **Risk:** Form submissions are lost since there is no persistent backend.
  - **Mitigation:** Clearly communicate to stakeholders that V1 is a frontend marketing demo. V2 will integrate a secure backend (e.g., Supabase or a HIPAA-compliant CRM webhook) for lead capture.

## 12. Future Roadmap (V2 & SaaS Ecosystem)
While the initial release (V1) focuses on the static marketing frontend, V2 represents a massive architectural shift. 

We are transitioning the project from a static Vite SPA into a **Turborepo Next.js Monorepo**. This will allow us to build and "dogfood" a suite of proprietary B2B SaaS products directly within the Harmony TCM ecosystem.

### The SaaS Spin-off Products
Detailed Product Requirements and System Designs for these products can be found in the `/docs/saas/` directory:
- **Aura Scheduler:** A multi-tenant booking and clinical charting system featuring AI voice-to-text SOAP notes.
- **Herb & Stock AI:** A smart dispensary inventory and prescription formula builder.
- **ZenContent:** A headless CMS and AI SEO writer built specifically for compliant wellness marketing.
- **Flow Intake:** Secure, mobile-first digital intake forms with AI red-flag summarization.
- **Harmony Retain:** Automated patient reactivation and retention campaigns via SMS/Email.
- **Pulse & Tongue AI:** A visual diagnostic vault and AI comparison tool for TCM practitioners.
- **Qi-Billing:** Automated insurance coding and Superbill generation.
- **ZenDesk Reception:** A 24/7 AI-powered voice and SMS virtual receptionist.
