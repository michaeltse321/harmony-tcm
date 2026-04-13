# SaaS Product Requirements Document: Harmony Retain

## 1. Product Vision
Increase retention and reactivation for wellness clinics by turning scheduling data into automated, compliant outreach—without spam, and without requiring staff to become marketers.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK allied health clinics (TCM, physio, chiro). UK GDPR compliance for marketing consent (PECR) is paramount.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization and EU GDPR data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch to target American clinics. US SMS regulations (A2P 10DLC) must be strictly handled.
- **Phase 4 (Asia Market):** Localization for regional languages and compliance with local data laws (e.g., PDPA).
- **Primary Users:** Clinics that rely on recurring visits and follow-up treatment plans.

## 3. Problem Statement
- Patients forget to book follow-ups once acute pain subsides.
- Clinics do not have time to run consistent retention campaigns.
- Generic CRM tools are not tailored to clinic workflows and compliance constraints.

## 4. Core Features (MVP)

### A. Patient Segmentation
- Segments based on visit history: “New patient”, “Active”, “At risk”, “Churned”.
- Rules configurable per clinic (e.g., at-risk = no visit in 45 days).
- Filters by service type, practitioner, and outcomes (Phase 2).

### B. Messaging Campaigns
- Email and SMS templates with clinic tone presets.
- Automated triggers: post-visit follow-up, missed appointment, no follow-up booked.
- Quiet hours and frequency caps.
- One-click booking links to Aura Scheduler (or configurable external link).

### C. Compliance & Consent
- Consent tracking: marketing vs transactional messaging.
- Audit log of every message sent.
- Unsubscribe flows and suppression lists.

### D. Reporting
- Conversions: message → booking.
- Revenue attribution by campaign.
- No-show reduction metrics.

## 5. AI-Assisted Features (Phase 2+)
- Personalization: draft messages using last visit/service + clinic tone.
- Suggested follow-up timing based on service type and clinic rules.
- “Human-in-the-loop” approvals for high-risk segments and first-time campaigns.

## 6. Roles & Permissions
- Owner/Admin: configure campaigns, consent policy, billing.
- Receptionist/Staff: view at-risk list, send manual messages.
- Practitioner: optionally send personal check-ins to assigned patients.

## 7. Non-Functional Requirements
- UK GDPR: strict consent enforcement and easy data export/deletion.
- Deliverability: domain verification, DKIM/SPF, SMS sender registration.
- Abuse prevention: rate limits and fraud detection to prevent spam behavior.

## 8. Success Metrics
- Increase 60-day retention by 15%+ for pilot clinics.
- Reduce no-shows by 10%+.
- Maintain low complaint rate (<0.1% spam complaints).

## 9. Roadmap
- Phase 1: Segmentation + basic triggers + email + booking links.
- Phase 2: SMS + AI personalization + practitioner check-in flows.
- Phase 3: Outcomes tracking + referral campaigns + multi-location analytics.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.