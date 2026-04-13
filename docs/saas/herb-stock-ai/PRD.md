# SaaS Product Requirements Document: Herb & Stock AI

## 1. Product Vision
Create an inventory and dispensing platform for TCM and herbal practices that eliminates spreadsheet-based stock management and dramatically reduces the time to produce accurate, compliant herbal formulas—while preventing stockouts and expiry waste.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout focusing strictly on UK clinics. UK GDPR compliance is paramount.
- **Phase 2 (EU Market):** Expand to the EU, ensuring language localization and EU GDPR data residency.
- **Phase 3 (US Market):** Full HIPAA compliance audit required before launch to target American clinics.
- **Phase 4 (Asia Market):** Localization for regional languages and compliance with local data laws (e.g., PDPA).
- **Primary Users:** Dispensaries that compound formulas and fulfill direct-to-patient shipments.

## 3. Problem Statement
- Inventory is tracked manually (Excel / paper), leading to inaccurate stock, expired products, and delayed fulfillment.
- Formula composition is slow, inconsistent, and not connected to live stock.
- Pricing, labels, and fulfillment documentation are inconsistent and hard to audit.

## 4. Core Features (MVP)

### A. Inventory (Dispensary)
- Items: raw herbs, granules, tinctures, pills, supplements.
- Units: grams, ml, capsule count, bottle count.
- Batches and expiry tracking: batch ID, supplier, received date, expiry date.
- Low-stock alerts and reorder thresholds.
- Stock adjustments with reason codes and audit trail.

### B. Formula Builder (Dispensing)
- Create formulas from reusable templates (classic formulas and clinic defaults).
- Add ingredients with dose per day and duration (e.g., 7 days, 14 days).
- Auto-calculate total grams/ml needed and subtract from inventory on fulfillment.
- Substitutions: allow “approved substitutes” by materia medica mapping (e.g., if out of stock).

### C. Fulfillment
- Generate labels: patient name/ID, dosage, warnings, ingredients.
- Generate printable packing slips and receipts (PDF).
- Fulfillment statuses: draft → prepared → packed → shipped → delivered.
- Shipping integration (Phase 2) via Royal Mail / Shippo / EasyPost (optional).

### D. Pricing
- Per-ingredient cost basis (weighted average per batch).
- Margin rules per clinic and per product category.
- Quote generation for patient.

## 5. AI-Assisted Features (Phase 2+)
- Formula suggestions based on pattern selection (non-diagnostic): “Select pattern(s) → suggest classic base formula(s) and common modifications.”
- Inventory-aware optimization: warn if formula would exhaust stock; propose equivalent substitutions.
- Compliance assistant: ensure label includes mandatory warnings (e.g., pregnancy, anticoagulants) based on tagged ingredients and clinic policy.

## 6. Roles & Permissions
- Clinic Owner/Admin: configuration, suppliers, pricing, audits.
- Practitioner: create prescriptions/formulas, view patient history.
- Dispensary Staff: fulfill, adjust inventory, print labels.

## 7. Non-Functional Requirements
- UK GDPR: patient identifiers and addresses are personal data; enforce strict RBAC and tenant isolation.
- Auditability: every stock adjustment and fulfillment step must be logged.
- Reliability: offline-friendly printing queue (optional) to avoid blocking fulfillment during transient outages.

## 8. Success Metrics
- Reduce dispensing time per formula by 50%+.
- Reduce stockouts and expiry write-offs by 30%+.
- 0 incidents of cross-tenant data access.

## 9. Roadmap
- Phase 1: Inventory + formula builder + basic fulfillment + PDF labels.
- Phase 2: AI suggestions + substitutions + shipping integration.
- Phase 3: Integrate with Aura Scheduler (pull appointment → create prescription workflow).


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.