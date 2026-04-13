# SaaS PRD: Qi-Billing (Automated Invoicing & Superbills)

## 1. Product Vision
To build a frictionless billing and insurance coding engine for holistic health clinics. Qi-Billing uses AI to automatically parse clinical notes and generate compliant invoices or "Superbills" tailored to the specific regulatory requirements of the UK, US, EU, and Asian markets.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial focus on Private Health Insurance (Bupa, AXA, Aviva) and self-pay invoicing.
- **Phase 2 (US Market):** Expansion to handle complex ICD-10 (diagnosis) and CPT (procedure) coding required for American Superbills.
- **Phase 3 (EU/Asia Markets):** Localization of tax/VAT rules and regional health coding standards.

## 3. Core Feature List

### A. AI Code Extraction (The Differentiator)
- **Natural Language Parsing:** A practitioner writes their standard clinical SOAP note (e.g., *"Treated patient for chronic lower back pain with electro-acupuncture for 30 minutes."*).
- **Automated Coding (US/Global):** The AI reads the note and automatically suggests the correct ICD-10 diagnosis codes (e.g., `M54.5` for Low Back Pain) and CPT procedure codes (e.g., `97810` for initial acupuncture).
- **UK Provider Codes (Phase 1):** Automatically appends the practitioner's specific Bupa/AXA provider numbers to the invoice.

### B. Dynamic Invoice Generation
- **One-Click Superbills:** Instantly generates a perfectly formatted, compliant PDF Superbill or Invoice.
- **Regional Toggles:** Clinics can toggle the output format between a "UK Private Health Invoice" (simple, provider numbers, VAT if applicable) and a "US Superbill" (complex, ICD-10/CPT codes, NPI numbers, Tax ID).
- **Automated Delivery:** Securely emails the PDF directly to the patient for them to submit to their insurer.

### C. Claim Tracking Dashboard
- **Status Monitoring:** A Kanban-style board for clinics to track which invoices have been Paid, Submitted to Insurance, or Rejected.
- **Revenue Analytics:** Basic reporting on revenue generated per practitioner or service type.

## 4. Compliance & Privacy (Global Strategy)
- **Financial Data:** Must integrate with Stripe for processing co-pays or self-pay balances, ensuring PCI-DSS compliance. We never store raw credit card numbers.
- **Health Data (UK/EU/US):** Superbills contain highly sensitive diagnostic codes. The generation and storage of these PDFs must be protected by strict access controls (RLS) and Application-Level Encryption.

## 5. Success Metrics
- **Time Saved:** Reduce the time a practitioner spends on end-of-day billing from 45 minutes to under 5 minutes.
- **Accuracy:** Achieve a 95%+ acceptance rate for AI-generated insurance claims.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.