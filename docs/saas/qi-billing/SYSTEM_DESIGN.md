# System Architecture & Design: Qi-Billing

This document outlines the multi-region architecture for the "Qi-Billing" SaaS, an automated insurance coding and invoicing platform designed for global expansion.

## 1. High-Level Architecture
- **Frontend:** Next.js (App Router) + Tailwind CSS (Admin Dashboard).
- **Backend/Database:** Supabase (PostgreSQL + RLS).
- **AI Coding Engine:** OpenAI API (GPT-4) with strict system prompts for ICD-10/CPT parsing.
- **PDF Generation:** `@react-pdf/renderer` or Puppeteer (via serverless functions) to dynamically generate localized invoices.
- **Payments:** Stripe Connect for processing self-pay or co-pay balances.

## 2. Multi-Region Database Deployment (Global Strategy)
Health and financial data are heavily regulated. We will use a **Multi-Region Architecture** to isolate data by continent:

- **UK Market (Phase 1):** Supabase `eu-west-2` (London) for UK GDPR.
- **US Market (Phase 2):** Supabase `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **EU/Asia Expansion (Phase 3):** Additional Supabase instances spun up in `eu-central-1` (Frankfurt) or `ap-southeast-1` (Singapore) as needed.

*The Next.js Edge middleware will route the API requests to the appropriate regional database based on the clinic's registration country.*

## 3. AI Code Extraction Flow

When a practitioner saves a clinical note in Aura Scheduler, they can trigger the Qi-Billing AI:

1. **Input:** The raw text of the SOAP note is sent to the Next.js API route (`/api/generate-codes`).
2. **De-identification:** The backend strips all PII (Patient Name, DOB) before sending to the LLM.
3. **AI Parsing:** The text is sent to GPT-4 via the OpenAI Enterprise API (Zero Data Retention) with a prompt:
   *"You are an expert medical biller. Analyze this clinical note and return a JSON object containing an array of the most likely ICD-10 diagnosis codes and CPT procedure codes based on the treatments described."*
4. **Output:** The JSON object is returned and stored in the `invoices` table. The practitioner is prompted to review and approve the suggested codes before finalizing the Superbill.

## 4. Dynamic PDF Generation (React-PDF)

Instead of relying on clunky HTML-to-PDF conversion libraries, we will use `@react-pdf/renderer` within a serverless API route or Edge Function to generate perfect, print-ready PDFs.

### The Flow
1. Practitioner clicks "Generate Superbill" on the dashboard.
2. A Next.js API route (`/api/generate-pdf?invoice_id=123`) fetches the invoice data (patient details, clinic details, provider numbers, ICD-10 codes, line items) from Supabase.
3. The data is passed to a `SuperbillDocument` React component built using `@react-pdf/renderer` primitives (`<Document>`, `<Page>`, `<View>`, `<Text>`).
4. The serverless function renders the React component to a PDF stream.
5. The PDF stream is returned to the client as a download, or securely saved to a Supabase Storage Bucket for later retrieval.

## 5. Database Schema (PostgreSQL)

1. **`invoices`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants)
   - `patient_id` (UUID, FK -> patients)
   - `practitioner_id` (UUID, FK -> users)
   - `appointment_id` (UUID, FK -> appointments)
   - `total_amount` (Decimal)
   - `status` (Enum: 'draft', 'unpaid', 'paid', 'submitted_to_insurance', 'rejected')
   - `type` (Enum: 'uk_private', 'us_superbill', 'standard_receipt')
   - `icd10_codes` (JSONB array of suggested/approved codes)
   - `cpt_codes` (JSONB array of suggested/approved codes)
   - `created_at` (Timestamp)

2. **`practitioner_billing_details`**
   - `practitioner_id` (UUID, FK -> users)
   - `bupa_provider_no` (String)
   - `axa_provider_no` (String)
   - `aviva_provider_no` (String)
   - `npi_number` (String, US only)
   - `tax_id` (String, US only)

## 6. Security & Encryption
- **Application-Level Encryption (ALE):** Because invoices contain diagnostic codes (ICD-10) linked to a patient, the `icd10_codes` and `cpt_codes` JSONB columns must be encrypted at the application level before being saved to Supabase.
- **Secure Delivery:** Superbill PDFs generated and emailed to patients must be password-protected (e.g., using the patient's DOB as the password) to prevent unauthorized access if the email is intercepted.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.