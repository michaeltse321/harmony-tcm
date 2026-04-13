# System Design: Harmony Retain

## 1. Architecture Overview
Harmony Retain is a multi-tenant retention automation platform that integrates with scheduling data and sends compliant communications via email/SMS providers.

- Frontend: Next.js admin dashboard
- Database: PostgreSQL (Supabase recommended)
- Event ingestion: webhooks from Aura Scheduler (and later adapters for other schedulers)
- Messaging: Resend (email) + Twilio (SMS)
- Jobs/Queue: scheduled triggers, retries, delivery receipts

## 2. Multi-Region Deployment Strategy (Global Compliance)
To ensure compliance with global data and marketing regulations (UK GDPR/PECR, EU GDPR, HIPAA, PDPA), Harmony Retain utilizes a Multi-Region Database Deployment strategy:

- **UK Deployment (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) to ensure data residency within the UK.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt).
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore).

*The Next.js Edge middleware will route API requests to the appropriate regional database based on the clinic's registration country.*

All tables include `tenant_id`. RLS enforces isolation. Event ingestion endpoints validate signed webhooks and map to tenant.

## 3. Data Model (Core Tables)

### patients
Minimal marketing profile (avoid storing unnecessary PHI).
- id, tenant_id
- email, phone
- marketing_consent (bool), transactional_consent (bool)
- created_at, updated_at

### visits
Represents appointment history needed for segmentation.
- id, tenant_id
- patient_id, practitioner_id, service_id
- start_time, status

### segments
- id, tenant_id
- name
- rule_json (e.g., last_visit_days > 45)

### campaigns
- id, tenant_id
- name, channel (email/sms)
- template_id
- trigger_type (post_visit, no_followup, dormant)
- trigger_rule_json
- status (active/paused)

### message_templates
- id, tenant_id
- subject (email), body (mjml/markdown)
- channel, variables_schema_json
- compliance_disclaimer_block (optional)

### message_outbox
Durable queue for messages.
- id, tenant_id
- patient_id, campaign_id
- channel
- payload_json
- status (queued/sent/failed/suppressed)
- sent_at, provider_message_id

### delivery_events
- id, tenant_id
- outbox_id
- provider_event (delivered/bounced/complained/unsubscribed)
- occurred_at

### suppression_list
- id, tenant_id
- patient_id
- reason (unsubscribed/complaint/manual)
- created_at

## 4. Key Flows

### A. Event Ingestion
1. Aura Scheduler sends an appointment event webhook (booked/completed/no-show).
2. Harmony Retain validates signature and writes to `visits`.
3. A job evaluates trigger rules and writes messages to `message_outbox`.

### B. Sending
1. Worker pulls queued messages.
2. Checks consent and suppression lists.
3. Sends via provider API (Resend/Twilio) with idempotency keys.
4. Writes delivery events and updates message status.

## 5. Consent & Compliance
- Separate transactional vs marketing consent.
- Transactional messages limited to appointment-related confirmations and essential reminders.
- Marketing campaigns require explicit opt-in; store evidence (timestamp, source).
- Easy data deletion/export tools.

## 6. Abuse Prevention & Deliverability
- Rate limit per tenant (messages/day).
- Warm-up mode for new tenants (gradually increase volumes).
- Domain verification and DKIM/SPF setup wizard.

## 7. Backups
- Daily backups + PITR for production.
- Off-site encrypted exports for disaster recovery.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.