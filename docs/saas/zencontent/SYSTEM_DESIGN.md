# System Design: ZenContent

## 1. Architecture Overview
ZenContent is a multi-tenant headless CMS with an AI-assisted authoring workflow and SEO automation.

- Frontend: Next.js Admin (dashboard), plus optional embedded widgets
- API: Next.js route handlers / server actions
- Database: PostgreSQL (Supabase recommended)
- Storage: S3-compatible object storage for media
- CDN: edge caching for public content API
- Jobs: queue for image transforms, sitemap builds, webhook retries

## 2. Multi-Region Deployment Strategy (Global Compliance)
To ensure compliance with global data regulations (UK GDPR, EU GDPR, HIPAA, PDPA), ZenContent utilizes a Multi-Region Database Deployment strategy:

- **UK Deployment (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) to ensure data residency within the UK.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt).
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore).

*The Next.js Edge middleware will route API requests to the appropriate regional database based on the clinic's registration country.*

All content tables include `tenant_id`. RLS restricts rows to the tenant. Public content delivery uses published-only views scoped by tenant.

## 3. Data Model (Core Tables)

### tenants
- id, name, domain(s), created_at

### users
- id, tenant_id, role (admin/editor/writer), name, email

### content_types
Optional dynamic models for agencies; for MVP, use fixed models.
- id, tenant_id, name, schema_json

### pages
- id, tenant_id
- slug, title, body (mdx or richtext json)
- seo_title, seo_description, og_image_url
- status (draft/published), published_at
- revisions_enabled (bool)

### articles
- id, tenant_id
- slug, title, excerpt, body
- author_name, tags (text[])
- seo_title, seo_description, og_image_url
- status, published_at

### redirects
- id, tenant_id, from_path, to_path, status_code, created_at

### media_assets
- id, tenant_id
- original_url, optimized_url, alt_text
- width, height, format

### compliance_policies
- id, tenant_id
- forbidden_phrases (text[])
- required_disclaimer_block (text)
- strict_mode (bool)

### publish_audit
- id, tenant_id, entity_type, entity_id
- violations (jsonb), published_by, published_at

## 4. Content Delivery

### Public Content API
- `/api/public/:tenant/pages/:slug`
- `/api/public/:tenant/articles/:slug`

Rules:
- Only returns `published` content.
- Edge-cached with short TTL; purge via webhook when content changes.

### Preview
Preview URLs include a signed token that allows access to draft content.

## 5. AI Authoring Workflow
AI is never allowed to publish directly.

1. Writer triggers “Generate Draft”.
2. Backend constructs a constrained prompt with tenant tone and compliance rules.
3. Output stored as a draft revision.
4. Compliance linter runs, producing violations and safe rewrite suggestions.
5. Editor reviews and publishes.

## 6. SEO Automation
- Generate `sitemap.xml` per tenant.
- Generate JSON-LD blocks for LocalBusiness + Article + FAQ where configured.
- Maintain redirect map to avoid losing rankings during slug changes.

## 7. Security & Abuse Controls
- Auth required for admin APIs.
- Rate limit AI endpoints and expensive transforms.
- Store audit logs for publishing and policy overrides.

## 8. Backups
- Daily automated backups + PITR for production.
- Nightly off-site encrypted dumps for disaster recovery.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.