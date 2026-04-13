# SaaS Products Ecosystem

This directory contains the strategy, architecture, and product requirement documents for the various Software-as-a-Service (SaaS) products incubated under the Harmony TCM umbrella. 

As we identify bottlenecks in traditional clinic operations, we build proprietary, AI-enhanced solutions. We "dogfood" these products internally at our clinic first to ensure market-fit before commercializing them for the broader B2B healthcare market.

## Current Products

### 0. [Shared Core Infrastructure](./_shared-core/ARCHITECTURE.md)
The foundational architecture that powers the entire Harmony SaaS ecosystem, allowing us to build 8 products without duplicating code.
- **Key Features:** Turborepo monorepo setup, Harmony UI shared component library, Single Sign-On (Clinic Hub), centralized Stripe billing, and strict DevSecOps CI/CD pipelines.
- **Documents:**
  - [Shared Core Architecture](./_shared-core/ARCHITECTURE.md)
  - [Global DevSecOps Strategy](./_shared-core/DEVSECOPS.md)

### 1. [Aura Scheduler](./aura-scheduler/PRD.md)
A modern, multi-tenant scheduling and clinic management platform designed for allied health professionals. 
- **Key Features:** Custom booking widgets, drag-and-drop practitioner calendars, and strict data isolation via Postgres RLS.
- **AI Differentiator:** Voice-to-text clinical charting using OpenAI Whisper and GPT-4 to automatically structure SOAP notes.
- **Documents:**
  - [Product Requirements Document (PRD)](./aura-scheduler/PRD.md)
  - [System Design & Architecture](./aura-scheduler/SYSTEM_DESIGN.md)

### 2. [Herb & Stock AI](./herb-stock-ai/PRD.md)
Inventory, dispensing, and formula management for TCM and herbal clinics.
- **Key Features:** Batch/expiry tracking, stock movements ledger, formula builder, fulfillment PDFs.
- **Documents:**
  - [Product Requirements Document (PRD)](./herb-stock-ai/PRD.md)
  - [System Design](./herb-stock-ai/SYSTEM_DESIGN.md)

### 3. [ZenContent](./zencontent/PRD.md)
Headless CMS + SEO and compliance guardrails for wellness clinics.
- **Key Features:** Content API, SEO toolkit, JSON-LD templates, publish linting for medical-claims compliance.
- **Documents:**
  - [Product Requirements Document (PRD)](./zencontent/PRD.md)
  - [System Design](./zencontent/SYSTEM_DESIGN.md)

### 4. [Flow Intake](./flow-intake/PRD.md)
Secure digital intake forms and consent workflows for clinics.
- **Key Features:** Form builder, magic links, PDF snapshots, audit events, optional AI summaries.
- **Documents:**
  - [Product Requirements Document (PRD)](./flow-intake/PRD.md)
  - [System Design](./flow-intake/SYSTEM_DESIGN.md)

### 5. [Harmony Retain](./harmony-retain/PRD.md)
Retention automation for clinics using booking history and consent-safe messaging.
- **Key Features:** Segmentation, campaign triggers, consent enforcement, deliverability controls, attribution reporting.
- **Documents:**
  - [Product Requirements Document (PRD)](./harmony-retain/PRD.md)
  - [System Design](./harmony-retain/SYSTEM_DESIGN.md)

### 6. [Pulse & Tongue AI](./pulse-tongue-ai/PRD.md)
A visual diagnostic vault and AI comparison tool tailored for TCM and holistic practitioners.
- **Key Features:** Secure in-app camera, timeline progress comparison, AI automated symptom tagging (GPT-4 Vision).
- **Documents:**
  - [Product Requirements Document (PRD)](./pulse-tongue-ai/PRD.md)
  - [System Design](./pulse-tongue-ai/SYSTEM_DESIGN.md)

### 7. [Qi-Billing](./qi-billing/PRD.md)
Automated insurance coding and Superbill generation for global health markets.
- **Key Features:** AI extraction of ICD-10/CPT codes from clinical notes, localized formatting (UK Private Health vs US Superbill), React-PDF dynamic generation.
- **Documents:**
  - [Product Requirements Document (PRD)](./qi-billing/PRD.md)
  - [System Design](./qi-billing/SYSTEM_DESIGN.md)

### 8. [ZenDesk Reception](./zendesk-reception/PRD.md)
A 24/7 AI-powered voice and SMS virtual assistant that handles missed calls and triages patient texts.
- **Key Features:** Twilio Voice integration, OpenAI Realtime voice streaming, automated SMS booking links, multi-lingual support.
- **Documents:**
  - [Product Requirements Document (PRD)](./zendesk-reception/PRD.md)
  - [System Design](./zendesk-reception/SYSTEM_DESIGN.md)

---

*Note: New SaaS products should be given their own dedicated sub-directory within `/docs/saas/` containing their respective PRD and System Design files.*
