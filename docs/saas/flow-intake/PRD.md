# SaaS Product Requirements Document: Flow Intake

## 1. Product Vision
Replace paper intake forms with a secure, mobile-first intake platform that reduces admin time, improves practitioner preparedness, and integrates with scheduling systems.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK clinics (TCM, physio, chiro). UK GDPR compliance for handling special category health data is paramount.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization and EU GDPR data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch to target American clinics.
- **Phase 4 (Asia Market):** Localization for regional languages and compliance with local data laws (e.g., PDPA).
- **Primary Users:** Multi-location clinics requiring standardized intake processes and solo practitioners looking to reduce admin time.

## 3. Problem Statement
- Paper forms are slow, error-prone, and not searchable.
- Manual transcription into EHRs wastes receptionist/practitioner time.
- Patients arrive without forms completed; appointments start late.
- Clinics need compliant consent collection and auditability.

## 4. Core Features (MVP)

### A. Form Builder (Admin)
- Drag-and-drop form builder with question types: text, textarea, number, checkbox, radio, dropdown, date, signature.
- Conditional logic (show/hide) based on answers.
- Versioned forms with “effective from” dates.
- Consent blocks: data processing consent, treatment consent, marketing consent.

### B. Patient Experience
- Mobile-first, accessible UX.
- Magic link delivery (no password) for intake completion.
- Resume later support.
- Multi-language (Phase 2).

### C. Submissions & Storage
- Store submissions as structured JSON + PDF snapshot for legal record.
- Submission status: sent → opened → completed → reviewed.
- Attach submission to patient and appointment.

### D. Practitioner Review
- “Summary view” of key answers.
- Flag answers based on rules (e.g., anticoagulants, pregnancy, severe pain).

## 5. AI-Assisted Features (Phase 2+)
- Red-flag summarization: produce a concise summary and highlight urgent items.
- Normalization: convert free-text medications and symptoms into structured tags.
- Draft note handoff: create a draft SOAP “Subjective” section from intake.

## 6. Roles & Permissions
- Owner/Admin: form templates, consent policies, retention rules.
- Practitioner: view assigned patient submissions, mark reviewed.
- Receptionist: send links, view completion status, resend reminders.

## 7. Non-Functional Requirements
- UK GDPR: special category data handling, encryption, access controls, and retention policies.
- Auditability: immutable log for submission events (sent/opened/completed/viewed).
- Availability: intake must be reachable on mobile networks; minimal payload.

## 8. Success Metrics
- 80%+ intakes completed before appointment start time.
- Reduce admin transcription time by 70%+.
- 0 incidents of cross-tenant access.

## 9. Roadmap
- Phase 1: Form builder + magic links + storage + practitioner review.
- Phase 2: AI summaries + integrations with Aura Scheduler and Cliniko.
- Phase 3: Patient portal + historical trends and outcomes tracking.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.