# System Architecture & Design: Pulse & Tongue AI

This document details the multi-region technical architecture for the "Pulse & Tongue AI" diagnostic SaaS, designed to comply with strict global health data laws.

## 1. High-Level Architecture
- **Frontend:** Next.js (App Router) + Tailwind CSS (Mobile-first PWA for in-clinic photography).
- **Backend/Database:** Supabase (PostgreSQL + RLS + Storage Buckets).
- **AI Vision:** OpenAI API (GPT-4 Vision).
- **Image Processing:** Sharp (for client-side resizing and optimization before upload).

## 2. Multi-Region Deployment Strategy (Global Compliance)
Handling special category data (health images) requires strict data residency compliance depending on the market. We will use a **Multi-Region Architecture**:

- **UK Deployment (Phase 1):**
  - Supabase Database & Storage hosted in `eu-west-2` (London).
  - Vercel Frontend hosted in London Edge regions.
- **EU Expansion (Phase 2):**
  - New Supabase instance spun up in `eu-central-1` (Frankfurt) for EU GDPR compliance.
- **US Expansion (Phase 3):**
  - New Supabase instance spun up in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
- **Asia Expansion (Phase 4):**
  - New Supabase instance spun up in `ap-southeast-1` (Singapore) to comply with local PDPA regulations.

*Note: The frontend Next.js app dynamically routes API requests to the correct regional Supabase instance based on the clinic's registration country.*

## 3. Secure Image Vault Architecture
We must guarantee that photos of patients are never saved to the practitioner's personal phone camera roll.

### The Flow
1. Practitioner logs into the Next.js PWA on their phone.
2. They open the `<CameraCapture />` component. We use the HTML5 `getUserMedia` API to access the camera directly within the browser.
3. The practitioner snaps the photo.
4. **Client-side Processing:** The image is instantly compressed and converted to WebP using `canvas` or WASM to save bandwidth.
5. **Upload:** The blob is sent via a secure signed URL to a Supabase Storage Bucket (with RLS policies restricting access to only users with the matching `tenant_id`).
6. The image blob is destroyed from the device's local memory (`URL.revokeObjectURL()`).

## 4. Database Schema (PostgreSQL)

1. **`diagnostic_images`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants)
   - `patient_id` (UUID, FK -> patients)
   - `practitioner_id` (UUID, FK -> users)
   - `storage_path` (String, e.g., "tenant-123/patient-456/tongue-789.webp")
   - `image_type` (Enum: 'tongue', 'posture', 'other')
   - `ai_analysis_json` (JSONB)
   - `created_at` (Timestamp)

## 5. Zero-Knowledge AI Vision Integration
When a practitioner requests an AI analysis of a tongue photo:

1. The Next.js backend generates a temporary, short-lived signed URL for the image.
2. The Next.js backend calls the OpenAI GPT-4 Vision API, passing the image URL and a strict system prompt:
   *"You are an expert TCM diagnostician. Analyze this image of a patient's tongue. Output a JSON object with the following keys: 'bodyColor', 'shape', 'coatingColor', 'coatingThickness', 'moisture', and 'redFlags'. Do not make a definitive medical diagnosis, only describe the visual symptoms."*
3. **Crucial Privacy Step:** No patient metadata (name, DOB, ID) is *ever* sent to OpenAI. We use the OpenAI Enterprise tier with "Zero Data Retention" enabled, ensuring the images are not used to train future models.
4. The JSON response is saved to the `diagnostic_images.ai_analysis_json` column.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.