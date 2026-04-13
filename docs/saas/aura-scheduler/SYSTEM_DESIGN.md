# System Architecture & Design Document (SaaS Scheduler)

This document outlines the technical architecture, stack, and database design for our proprietary multi-tenant clinic management SaaS, "Aura Scheduler."

## 1. High-Level Architecture
We are transitioning from a static marketing site to a full-stack, dynamic SaaS platform. The architecture is designed for rapid development (AI-assisted), low latency, and strict multi-tenant data isolation.

### The Stack
- **Frontend Framework:** Next.js (App Router, React 18+)
  - Next.js provides Server-Side Rendering (SSR) for the marketing pages and secure Server Actions for API mutations, eliminating the need for a separate Node.js backend.
- **Styling & UI:** Tailwind CSS, Framer Motion, and shadcn/ui (for rapid, accessible admin components).
- **Backend & Database:** Supabase
  - Provides a managed PostgreSQL database, Authentication, Row Level Security (RLS), and Edge Functions.
- **Payments:** Stripe (Stripe Connect for multi-party payouts).
- **Email/SMS:** Resend (Email) and Twilio (SMS).
- **AI Integration:** OpenAI API (Whisper for transcription, GPT-4 for clinical note structuring).

## 2. Infrastructure & Hosting Options (Cost vs. Robustness)

When deploying Aura Scheduler, we must balance the strict security requirements of a healthcare SaaS against infrastructure costs. Below are the two extreme ends of the spectrum for hosting our database and backend.

### Option A: The Cheapest Route (Self-Hosted VPS)
This route optimizes for the lowest monthly dollar cost by trading developer time for infrastructure management.
- **The Setup:** Rent a bare-metal Virtual Private Server (VPS) from a provider like Hetzner (EU) or DigitalOcean (London). Install Docker, and run the open-source version of Supabase (or just raw PostgreSQL) alongside the Next.js Node server using PM2 or PM2/Docker Compose.
- **The Cost:** ~$5 to $12 per month.
- **The Pros:** Extremely cheap. You get 50GB+ of SSD storage instantly (compared to 8GB on managed plans). No vendor lock-in.
- **The Cons (The Hidden Cost):** You are 100% responsible for UK GDPR compliance at the OS level. You must manually configure `ufw` firewalls, set up SSL certificates with Certbot, patch Linux security vulnerabilities, configure PgBouncer for connection pooling, and write custom cron jobs to dump backups to an S3 bucket. If the server goes down at 3 AM, clinics cannot book appointments until you SSH in and fix it.

### Option B: The Most Robust Route (Fully Managed Serverless)
This route optimizes for maximum reliability, compliance, and developer velocity by offloading DevOps to specialized cloud providers. This is the **recommended** path for a B2B Healthcare SaaS.
- **The Setup:** 
  - **Frontend & API:** Hosted on **Vercel** (Pro Plan). Vercel handles global Edge caching, DDoS protection, and instant CI/CD deployments for Next.js.
  - **Database & Auth:** Hosted on **Supabase Cloud** (Pro Plan). Supabase provides a managed PostgreSQL instance with built-in connection pooling, automated daily backups, and Row Level Security (RLS) configured via their dashboard.
- **The Cost:** ~$45 per month ($20 Vercel Pro + $25 Supabase Pro).
- **The Pros:** Zero DevOps required. Instant horizontal scaling. Automatic SSL provisioning. Built-in daily backups. High availability (99.9% uptime SLAs). Security patching is handled by teams of dedicated engineers.
- **The Cons:** Higher baseline monthly cost. Storage overages apply if you exceed 8GB of database space ($0.125/GB).

## 3. Multi-Tenancy Strategy (Crucial)
Because we are building a SaaS where multiple clinics store highly sensitive patient data (PHI), we must ensure **Clinic A** cannot access **Clinic B's** data.

We will use **Row Level Security (RLS)** in Supabase (PostgreSQL). Every table will have a `tenant_id` column. RLS policies will ensure that a user can only `SELECT`, `INSERT`, `UPDATE`, or `DELETE` rows where the `tenant_id` matches the `tenant_id` of their authenticated JWT token.

## 3. Database Schema (PostgreSQL)

Here is a simplified schema of the core tables:

### Core Tables
1. **`tenants` (Clinics)**
   - `id` (UUID, PK)
   - `name` (String, e.g., "Harmony TCM")
   - `stripe_account_id` (String, for Stripe Connect)
   - `created_at` (Timestamp)

2. **`users` (Practitioners & Admins)**
   - `id` (UUID, PK, matches Supabase Auth ID)
   - `tenant_id` (UUID, FK -> tenants.id)
   - `role` (Enum: 'admin', 'practitioner', 'receptionist')
   - `name`, `email`

3. **`patients` (CRM)**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants.id)
   - `first_name`, `last_name`, `email`, `phone`, `dob`
   - *RLS Policy: Only users with the same `tenant_id` can view this record.*

4. **`services`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK)
   - `name` (e.g., "Initial Acupuncture Consult")
   - `duration_minutes` (Int)
   - `price` (Decimal)

5. **`appointments`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK)
   - `patient_id` (UUID, FK -> patients.id)
   - `practitioner_id` (UUID, FK -> users.id)
   - `service_id` (UUID, FK -> services.id)
   - `start_time` (Timestamp with Timezone)
   - `end_time` (Timestamp with Timezone)
   - `status` (Enum: 'scheduled', 'completed', 'cancelled', 'no_show')

6. **`clinical_notes` (EHR)**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK)
   - `appointment_id` (UUID, FK)
   - `practitioner_id` (UUID, FK)
   - `content` (JSONB or encrypted Text)
   - `ai_transcript` (Optional text, if AI dictation was used)

## 4. API & Data Flow (The Booking Process)

How a patient books an appointment via the custom widget on the clinic's website:

1. **Load Availability:**
   - The React widget fetches `/api/availability?tenant_id=XYZ&service_id=123`.
   - The Next.js API queries Supabase for the practitioner's working hours minus any existing `appointments` for that day.
   - It returns an array of available 15-minute blocks.
2. **Submit Booking:**
   - Patient selects a time, fills out their Name and Email, and hits "Book".
   - Next.js API receives the payload.
   - It uses a Server Action (or Supabase Admin key) to:
     a) Create or find the `patient` record.
     b) Insert the `appointment` record (checking for double-booking conflicts).
   - If successful, triggers an email via Resend to the patient.

## 5. Multi-Region Deployment Strategy (Global Compliance)
To ensure compliance with global health data regulations (UK GDPR, EU GDPR, HIPAA, PDPA), Aura Scheduler utilizes a Multi-Region Database Deployment strategy:

- **UK Deployment (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) to ensure data residency within the UK.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt).
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore).

*The Next.js Edge middleware will route API requests to the appropriate regional database based on the clinic's registration country.*

- **Encryption:** Supabase encrypts data at rest (AES-256) and in transit (TLS). However, for maximum compliance across all regions, we must implement **Application-Level Encryption (ALE)** for the `clinical_notes.content` field using a library like `iron-webcrypto`. This ensures that even if the database is compromised, the actual medical notes remain unreadable.
- **Rate Limiting & DDoS Protection:** Because the booking widget is public-facing, the `POST /api/book` route is vulnerable to bot spam. We must implement rate limiting (e.g., using Upstash Redis or Vercel KV) to restrict bookings to X requests per IP per hour.
- **Zero-Knowledge AI:** When sending audio to OpenAI Whisper or transcripts to GPT-4, we must ensure we use the Enterprise API (which does not train on user data) and we must strip all Personally Identifiable Information (PII) from the prompt before it is sent to the LLM.
- **Audit Logs:** We will implement Postgres triggers to log every time a user views, edits, or deletes a `patient` or `clinical_note` record, ensuring HIPAA/GDPR auditability.

## 6. Data Resilience & Backup Strategy
Given the critical nature of medical records and scheduling data, Aura Scheduler will implement a multi-tiered backup strategy:

1. **Automated Primary Backups (Supabase Pro):**
   - The Supabase Pro plan (\$25/mo) automatically takes a snapshot of the entire PostgreSQL database every 24 hours.
   - These backups are retained for 7 days.
   - Restoration can be triggered via the Supabase Dashboard in the event of catastrophic data corruption or accidental deletion.

2. **Point-in-Time Recovery (Phase 3 Upgrade):**
   - As we onboard commercial beta clinics, we will upgrade the Supabase compute instance to enable Point-in-Time Recovery (PITR).
   - PITR backs up the database incrementally (using Write-Ahead Logs), allowing us to restore the database to *any specific second* (e.g., "Restore to 2:14 PM before the rogue script deleted the patient records").

3. **Off-site Disaster Recovery (Cold Storage):**
   - Relying solely on one cloud provider (Supabase/AWS) is a single point of failure.
   - We will implement a nightly GitHub Action (or Vercel Cron Job) that runs `pg_dump` against the Supabase database.
   - The encrypted SQL dump will be securely transferred to a separate UK-based cold storage bucket (e.g., AWS S3 eu-west-2 or Cloudflare R2).
   - This ensures we maintain full ownership of the clinical data independently of Supabase.

## 7. AI Integration Strategy
The standout feature of Aura Scheduler will be the **AI Clinical Assistant**.
1. After an appointment, the practitioner taps a "Microphone" button in the browser (using the Web Audio API).
2. They dictate their findings: *"Patient presented with lower back pain, applied needles to BL23, GB25. Advised heat therapy."*
3. The audio blob is sent to our Next.js backend.
4. **Security Step:** The backend strips patient names/DOB and replaces them with anonymous IDs.
5. The audio is forwarded to the OpenAI Whisper API for transcription.
6. The transcript is sent to GPT-4 with a strict system prompt: *"Format the following transcription into a professional SOAP medical note. Do not invent any facts not present in the audio."*
7. The structured JSON is returned, re-associated with the patient, encrypted via Application-Level Encryption, and saved into the `clinical_notes` table.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.