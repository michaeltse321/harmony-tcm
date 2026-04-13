# System Design: Herb & Stock AI

## 1. Architecture Overview
Herb & Stock AI is a multi-tenant SaaS with strict isolation and strong auditability.

- Frontend: Next.js (App Router)
- Database: PostgreSQL (Supabase recommended for RLS + auth)
- Storage: S3-compatible object storage for PDFs/labels
- Queue/Jobs: background processing for PDF generation, notifications, shipping updates
- Auth: Supabase Auth with RBAC claims (admin/practitioner/dispensary)

## 2. Multi-Region Deployment Strategy (Global Compliance)
To ensure compliance with global health and inventory data regulations (UK GDPR, EU GDPR, HIPAA, PDPA), Herb & Stock AI utilizes a Multi-Region Database Deployment strategy:

- **UK Deployment (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) to ensure data residency within the UK.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt).
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore).

*The Next.js Edge middleware will route API requests to the appropriate regional database based on the clinic's registration country.*

Every table includes `tenant_id` (UUID). PostgreSQL Row Level Security (RLS) policies restrict access to the current tenant.

## 3. Data Model (Core Tables)

### tenants
- id, name, region, created_at

### users
- id (auth id), tenant_id, role, name, email

### products
Represents dispensary items (single herb, formula granules, tincture).
- id, tenant_id
- type (enum: raw_herb, granule, tincture, pill, supplement)
- name, latin_name (optional), common_name (optional)
- unit (enum: g, ml, count)
- tags (jsonb)

### inventory_batches
- id, tenant_id, product_id
- supplier_id, batch_code, received_at, expires_at
- quantity_on_hand (numeric)
- unit_cost (numeric)

### inventory_movements
Immutable audit trail of inventory changes.
- id, tenant_id, product_id, batch_id (optional)
- movement_type (enum: receive, adjust, dispense, return, waste)
- quantity_delta (numeric)
- reason_code (text)
- related_entity_type (appointment, prescription, fulfillment)
- related_entity_id (uuid)
- created_at, created_by_user_id

### formulas
Reusable templates and patient-specific prescriptions.
- id, tenant_id
- kind (enum: template, prescription)
- name
- patient_id (nullable for templates)
- notes (text)

### formula_items
- id, tenant_id, formula_id, product_id
- dose_per_day (numeric)
- days (int)
- total_quantity (numeric)
- substitution_group_id (nullable)

### fulfillments
Represents a dispensing run.
- id, tenant_id, formula_id, patient_id
- status (enum: draft, prepared, packed, shipped, delivered, cancelled)
- shipping_provider (nullable), tracking_number (nullable)
- label_pdf_url (nullable), packing_slip_pdf_url (nullable)
- created_at, created_by_user_id

## 4. Key Flows

### A. Receiving Stock
1. Admin creates product and supplier (optional).
2. Dispensary staff creates a batch with expiry and quantity.
3. System writes an `inventory_movement` of type `receive`.

### B. Building a Prescription
1. Practitioner creates a prescription formula.
2. Adds ingredients with dose/day and duration.
3. System computes total required quantities and warns if below stock thresholds.

### C. Fulfillment (Dispense)
1. Dispensary staff starts a fulfillment from a formula.
2. System allocates inventory from batches FEFO (first-expire-first-out).
3. System writes `inventory_movements` of type `dispense` per product/batch.
4. System generates label PDFs and stores them in object storage.

## 5. Security & Compliance
- RLS enforced on every table containing tenant or patient data.
- Immutable movement ledger (`inventory_movements`) for audits.
- Encryption at rest and in transit; consider application-level encryption for patient addresses.
- Avoid storing diagnosis; store practitioner notes and formula composition.

## 6. Backups
- Daily automated backups + PITR for production.
- Nightly off-site encrypted `pg_dump` to separate storage provider.

## 7. Integration Points
- Aura Scheduler: create a prescription from an appointment; optionally pre-fill patient details.
- Accounting: export invoices/receipts (CSV, Xero integration in Phase 3).


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.