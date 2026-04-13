# SaaS Product Requirements Document: ZenContent

## 1. Product Vision
Provide wellness clinics with a compliant, SEO-first content system that makes it effortless to publish high-quality pages and articles without WordPress, and without risking non-compliant medical claims.

ZenContent is a headless CMS + AI writing assistant designed specifically for allied health and wellness businesses.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK wellness clinics (TCM, physio, chiro). UK GDPR compliance is paramount for the admin accounts.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization and EU GDPR data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch to target American clinics (even though marketing content is rarely PHI, the backend may integrate with patient systems).
- **Phase 4 (Asia Market):** Localization for regional languages and compliance with local data laws (e.g., PDPA).
- **Primary Users:** Clinic owners, marketers, and SEO agencies building multiple clinic websites.

## 3. Problem Statement
- Clinics need SEO content but lack time, skill, and compliance awareness.
- WordPress is brittle (plugin debt, security issues, inconsistent design).
- Generic AI writing tools produce risky medical claims and inconsistent brand tone.

## 4. Core Features (MVP)

### A. Headless CMS (Clinic Content)
- Manage content types: Pages, Services, Practitioners, Locations, Articles.
- Draft/publish workflow with scheduling.
- Revision history and rollback.
- Media library with image optimization (WebP/AVIF) and alt-text enforcement.

### B. Delivery & Integrations
- Content API (REST/GraphQL) with tenant isolation.
- Webhooks to trigger site rebuilds (Vercel/Netlify) on publish.
- Content preview URLs with signed tokens.

### C. SEO Toolkit
- Per-page title/description fields and Open Graph controls.
- JSON-LD schema templates: LocalBusiness, Physician/HealthAndBeautyBusiness, FAQ, Article.
- Sitemap generator + robots.txt templates.
- Redirect manager (301/302) for content migrations.

### D. Compliance Guardrails (Must-Have)
- “Claims policy” enforced per tenant (rules like disallow “cures”, “guarantees”).
- Required disclaimer blocks for health content (configurable).
- Automated linting on publish: flags risky language and missing citations/disclaimers.

## 5. AI-Assisted Features (Phase 2+)
- “Generate article brief” from target keyword + clinic modality.
- “Write compliant draft” in clinic tone with guardrails.
- “Rewrite to safer language” suggestions when violations occur.
- “Internal linking” suggestions to improve topical authority.

## 6. Roles & Permissions
- Owner/Admin: content models, compliance policies, publishing rights.
- Editor: create/edit/publish content.
- Writer: create/edit drafts only.

## 7. Non-Functional Requirements
- UK GDPR: store only necessary user/account data; content itself is typically not PHI.
- Reliability: webhook delivery retries and delivery logs.
- Performance: API responses cached and edge-delivered.

## 8. Success Metrics
- Publish time per article reduced to under 30 minutes.
- Improved SEO: increased impressions and conversions after 90 days.
- 0 compliance incidents reported by clinics.

## 9. Roadmap
- Phase 1: CMS + SEO fields + webhooks + guardrails.
- Phase 2: AI authoring workflow + schema automation + internal linking.
- Phase 3: Multi-site/multi-location support + agency plan + white-labeling.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.