# SaaS Product Requirements Document: "Aura Scheduler"
*(Working Title for the Harmony TCM spin-off SaaS)*

## 1. Product Vision
To build a modern, AI-enhanced, and beautifully designed practice management and scheduling platform for allied health professionals (Acupuncturists, Osteopaths, Physiotherapists).

We will "dogfood" the product by using it internally for Harmony TCM first, ensuring it perfectly meets the needs of a real clinic, before commercializing it as a multi-tenant B2B SaaS product in the UK/EU market.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK boutique and premium wellness clinics (TCM, Massage, Chiropractic). UK GDPR compliance is paramount.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization and EU GDPR data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch to target American clinics.
- **Phase 4 (Asia Market):** Localization for regional languages and compliance with local data laws (e.g., PDPA).
- **Patients:** End-users booking appointments who expect a seamless, mobile-first, and aesthetically pleasing checkout experience across all regions.

## 3. Core Feature List (The "What")

### A. Patient-Facing Features (The Booking Widget)
- **Customizable Booking Flow:** A beautifully animated (Framer Motion) calendar picker that clinics can embed or link to.
- **Service Selection:** Grouped by category (e.g., Initial Consult, Follow-up).
- **Timezone Awareness:** Automatic timezone conversion for telehealth or international clients.
- **Intake Forms:** Digital forms that patients fill out *before* the appointment, securely stored in their file.
- **Payments:** Upfront deposits or full payments via Stripe.
- **Automated Reminders:** SMS & Email reminders (e.g., 24 hours before) to reduce no-shows.

### B. Clinic/Practitioner Features (The EHR Backend)
- **Smart Calendar:** Drag-and-drop calendar for practitioners to manage their day, block out personal time, and see upcoming appointments.
- **Patient Profiles (CRM):** A unified view of a patient’s history, contact details, and upcoming visits.
- **Clinical Notes (Charting):** Secure, templated charting (e.g., SOAP notes - Subjective, Objective, Assessment, Plan).
- **AI-Assisted Charting (Differentiator):** A feature where practitioners can dictate their notes via voice, and AI (OpenAI Whisper + GPT-4) structures it into a professional clinical note.
- **Invoicing & Billing:** Generate PDF receipts and process card payments on file.

### C. SaaS/Admin Features (The Business Backend)
- **Multi-Tenancy:** The database architecture must isolate data so Clinic A can never see Clinic B's patients.
- **Self-Serve Onboarding:** Clinics can sign up, create an account, and start configuring their schedule without talking to sales.
- **Subscription Billing:** We charge clinics a monthly SaaS fee (e.g., £29/month/practitioner) via Stripe Billing.
- **Role-Based Access Control (RBAC):** Permissions for Clinic Owners, Practitioners, and Receptionists.

## 4. Phased Development Roadmap

### Phase 1: The Booking Engine (MVP)
*Goal: Replace the demo form on the Harmony TCM site with a working, custom booking system.*
- Set up the multi-tenant database (Supabase) with strict RLS policies.
- Build the Practitioner Calendar view (to set availability).
- Build the Patient Booking UI (the custom React/Tailwind widget).
- Send basic email confirmations.
- **Security Check:** Implement rate-limiting on the booking API to prevent malicious booking spam.

### Phase 2: The Clinical Backend (Dogfooding)
*Goal: Harmony TCM runs its entire operation on the software.*
- Implement Patient CRM and basic Clinical Notes.
- Add Stripe for taking deposits during booking.
- Add digital Intake Forms.
- **Security Check:** Implement application-level encryption for sensitive clinical notes before saving to the database.

### Phase 3: SaaS Commercialization (Launch)
*Goal: Open the platform to other clinics to generate recurring revenue.*
- Implement Stripe Connect (so other clinics can accept payments).
- Build the marketing landing page and self-serve signup flow.
- Launch the AI Voice-to-Text charting feature as a premium upsell.
- Ensure formal UK GDPR and ICO (Information Commissioner's Office) registration.
- **Compliance:** Establish automated data retention and deletion policies (Right to be Forgotten).

## 5. Non-Functional Requirements (Security & Performance)
- **Security:** All API routes must authenticate requests. Patient-facing APIs must be strictly rate-limited. 
- **Privacy:** Absolutely no third-party tracking pixels (like Meta Pixel or Google Analytics) are permitted on pages handling PHI (intake forms, clinical notes).
- **Availability:** Target 99.9% uptime, as clinics rely on this software to operate daily.
- **Performance:** Booking widget must load in under 2 seconds.

## 6. Success Metrics
- **Internal:** Harmony TCM completely migrates off any manual or 3rd-party scheduling tools.
- **Commercial:** Onboard 10 beta clinics within 3 months of SaaS launch.
- **Performance:** Booking flow completes in under 30 seconds for patients.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.