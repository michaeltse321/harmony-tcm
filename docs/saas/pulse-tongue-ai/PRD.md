# SaaS PRD: Pulse & Tongue AI

## 1. Product Vision
To create a secure, HIPAA/GDPR-compliant visual diagnostic tool specifically tailored for Traditional Chinese Medicine (TCM) and holistic health practitioners. The app allows practitioners to securely capture, analyze, and compare patient tongue and posture images over time, using AI to provide an objective diagnostic baseline.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK clinics. UK GDPR compliance is paramount.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization (French, German) and EU-specific data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch. High demand for visual proof of efficacy for insurance claims.
- **Phase 4 (Asia Market):** Localization for Mandarin, Japanese, and Korean. Adjusting AI models to recognize regional diagnostic nuances.

## 3. Core Feature List

### A. Secure Image Capture & Vault
- **In-App Camera:** A mobile-responsive web app where practitioners can snap photos directly into the patient's file. The image is *never* saved to the practitioner's personal device camera roll (crucial for GDPR/HIPAA).
- **Patient Timeline:** A visual, chronological feed of tongue and posture photos for each patient.

### B. AI Diagnostic Analysis (Vision)
- **Automated Tagging:** GPT-4 Vision analyzes the image and generates tags based on TCM diagnostic criteria (e.g., "Pale tongue body", "Thick yellow coating", "Teeth marks on edges", "Swollen").
- **AI Second Opinion:** Generates a short, objective summary of the visual findings to assist the practitioner in forming their diagnosis.
- **Human-in-the-Loop:** The AI suggests findings, but the practitioner must manually verify or override them before they are saved to the clinical note.

### C. Visual Progress Comparison
- **Split-Screen UI:** Allows practitioners to place an image from "Week 1" side-by-side with an image from "Week 8".
- **Patient Export:** Generates a secure, branded PDF or email link showing the visual progress to the patient (improving patient retention and perceived value).

## 4. Compliance & Privacy (Global Strategy)
- **UK/EU GDPR:** Explicit patient consent forms built into the onboarding flow before a photo can be taken. The "Right to be Forgotten" instantly wipes the image blob from storage.
- **US HIPAA:** BAA (Business Associate Agreements) signed with cloud providers. Audit logs tracking exactly who viewed which image and when.

## 5. Success Metrics
- **Usage:** Practitioners upload an average of 2 images per patient visit.
- **Retention:** Clinics using the "Patient Export" feature see a 15% increase in patient rebooking rates.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.