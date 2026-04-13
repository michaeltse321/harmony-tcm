# Shared Core Architecture (Harmony SaaS Ecosystem)

To ensure rapid development, maximum code reuse, and a consistent user experience across the entire suite of 8 Harmony TCM SaaS products (Aura Scheduler, Flow Intake, ZenContent, etc.), we utilize a **Shared Core Architecture**.

This document outlines the technical standards for the Monorepo, Shared Design System, Single Sign-On (SSO), and Centralized Billing.

---

## 1. The Monorepo Strategy (Turborepo)
Rather than maintaining 8 separate Git repositories with 8 separate deployment pipelines, all Harmony SaaS products will live in a single **Turborepo**.

### Repository Structure
```text
harmony-saas-monorepo/
├── apps/
│   ├── aura-scheduler/      # Next.js App
│   ├── flow-intake/         # Next.js App
│   ├── zencontent/          # Next.js App
│   └── clinic-hub/          # Next.js App (The Central Dashboard)
├── packages/
│   ├── ui/                  # Shared React components (Tailwind/Radix)
│   ├── database/            # Supabase schemas, types, and clients
│   ├── billing/             # Shared Stripe logic
│   ├── ai/                  # Shared OpenAI/Whisper utility functions
│   ├── config/              # Shared ESLint, TSConfig, Prettier
└── turbo.json               # Turborepo configuration
```

### Benefits
- **AI-Friendly:** AI coding agents have full context of the entire ecosystem in one workspace.
- **Dependency Management:** Upgrading React, Next.js, or Tailwind is done once at the root level.
- **Speed:** Turborepo caches builds. If you only change `flow-intake`, it instantly deploys without rebuilding `aura-scheduler`.

---

## 2. Single Sign-On (SSO) & The "Clinic Hub"
Clinics must not be forced to remember multiple passwords or configure their clinic details (name, address, logo) 8 times.

### The "Clinic Hub" App
We will build a central Next.js application (`apps/clinic-hub`) that acts as the entry point for all practitioners.
1. User logs into `hub.harmonytcm.com` via Supabase Auth.
2. They view a dashboard displaying tiles for the SaaS products they are subscribed to.
3. Clicking "Aura Scheduler" securely redirects them to `scheduler.harmonytcm.com` via a shared Supabase Auth session (using a wildcard cookie domain `.harmonytcm.com`).

### Centralized Tenant Data
The `database` package holds the master `tenants` and `users` tables. All 8 apps query this single source of truth to enforce Row Level Security (RLS) and Role-Based Access Control (RBAC).

---

## 3. "Harmony UI" Shared Design System
To maintain the premium, "wabi-sabi" aesthetic across all products without duplicating CSS, we extract all UI components into the `packages/ui` directory.

### The Stack
- **Framework:** React 18+
- **Styling:** Tailwind CSS
- **Primitives:** Radix UI (headless, accessible components)
- **Animations:** Framer Motion

### Usage
If the Aura Scheduler needs a button, it imports it from the shared internal package:
```tsx
import { Button } from '@harmony/ui';

export default function BookAppointment() {
  return <Button variant="primary">Book Now</Button>;
}
```
If the design team decides to round the corners of all buttons, changing `packages/ui/Button.tsx` updates every single SaaS app on the next deploy.

---

## 4. Centralized Billing Engine
Handling subscriptions, upgrades, prorations, and failed payments is incredibly complex. We will abstract this into a single `packages/billing` library.

### Stripe Integration
- **One Stripe Account:** We use a single Stripe account for the entire ecosystem.
- **Product Bundling:** A clinic can subscribe to the "Base Bundle" (Aura + Flow Intake) or the "Premium Bundle" (All Apps).
- **The Webhook Handler:** The `clinic-hub` app handles the Stripe webhook (`invoice.paid`, `customer.subscription.deleted`) and updates the `subscriptions` table in Supabase.
- **App-Level Verification:** When a user opens `zencontent`, the app simply queries the `subscriptions` table to check if they have an active license for that specific product before rendering the UI. 

By centralizing Auth, Billing, Database schemas, and UI components into a Turborepo, launching a new SaaS product like "Herb & Stock AI" becomes as simple as snapping together pre-built Lego blocks.

---

## 5. DevSecOps & Security
Security is a first-class citizen in the Harmony SaaS ecosystem. All products inherit a strict DevSecOps pipeline and security baseline.
- Please review the complete **[Global DevSecOps Strategy](./DEVSECOPS.md)** for details on our CI/CD security gates, Application-Level Encryption (ALE), and penetration testing protocols.
