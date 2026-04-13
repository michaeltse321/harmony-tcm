# System Design: Flow Intake

## 1. Architecture Overview
Flow Intake is a multi-tenant intake and consent platform with secure patient link delivery and optional AI summarization.

- Frontend: Next.js (patient intake + admin dashboard)
- Database: PostgreSQL (Supabase recommended)
- Storage: object storage for PDF snapshots and attachments
- Email/SMS: Resend + Twilio for magic links and reminders
- Jobs: queue for PDF generation, reminder scheduling, AI summarization

## 2. Multi-Region Deployment Strategy (Global Compliance)
To ensure compliance with global health data regulations (UK GDPR, EU GDPR, HIPAA, PDPA), Flow Intake utilizes a Multi-Region Database Deployment strategy:

- **UK Deployment (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) to ensure data residency within the UK.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt).
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore).

*The Next.js Edge middleware will route API requests to the appropriate regional database based on the clinic's registration country.*

All data tables include `tenant_id`. RLS enforces isolation. Patient-facing endpoints are scoped by signed tokens, not raw tenant IDs.

## 3. Data Model (Core Tables)

### form_templates
- id, tenant_id
- name, schema_json (questions/logic)
- version, status (active/inactive)
- effective_from

### form_submissions
- id, tenant_id
- patient_id, appointment_id (nullable for general intake)
- template_id, template_version
- answers_json (jsonb)
- status (sent/opened/completed/reviewed)
- completed_at, reviewed_at, reviewed_by

### consent_records
- id, tenant_id
- submission_id
- consent_type (data_processing, treatment, marketing)
- accepted (bool)
- accepted_at, ip_address, user_agent

### intake_tokens
Short-lived tokens for access without passwords.
- id, tenant_id
- submission_id
- token_hash
- expires_at
- used_at (nullable)

### submission_audit
- id, tenant_id
- submission_id
- event (sent/opened/completed/viewed/exported)
- actor_user_id (nullable), actor_type (patient/staff/system)
- created_at

## 4. Patient Link Security
- Tokens are random, high-entropy and stored as hashes.
- The link contains a token, never a raw submission ID.
- Tokens expire by default (e.g., 7 days) and can be rotated/resend.
- Rate limit token verification endpoints.

## 5. PDF Snapshots
- On completion, generate a PDF snapshot of the intake and store in object storage.
- Store the PDF URL and checksum to detect tampering.

## 6. AI Summarization (Optional)
AI is opt-in per tenant and per form.

Pipeline:
1. On submission completion, enqueue summarization job.
2. Remove PII where possible (names, addresses) before sending to LLM.
3. Produce: summary bullets, red flags, and suggested tags.
4. Store AI output separately with its own retention policy.

## 7. Integrations
- Aura Scheduler: auto-send intake links on booking confirmation; attach to appointment.
- Webhooks: notify clinic systems when intake completed.

## 8. Backups
- Daily backups + PITR for production.
- Nightly off-site encrypted exports for disaster recovery.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.