# Live Scheduling API Evaluation & Integration Strategy (UK Focus)

This document evaluates the top live scheduling APIs and practice management platforms suitable for the **Harmony TCM** clinic based in the **United Kingdom**. The goal is to provide a smooth, premium booking experience for patients using a **Fully Custom UI (Strategy 2)**, while ensuring strict compliance with UK GDPR and operational efficiency.

## 1. Evaluation Criteria (UK & Custom UI Focus)

For a Traditional Chinese Medicine (TCM) clinic in the UK building a custom React frontend, the API must be evaluated against the following criteria:
- **UK GDPR Compliance:** Secure handling of special category data (health data) with data centers preferably in the UK or EU.
- **REST/GraphQL API Quality:** We are building a custom frontend. The API must support fetching available time slots, practitioners, services, and creating appointments securely without CORS issues or strict, undocumented rate limits.
- **Clinic Management (EHR):** Does the platform also handle the backend clinic operations (patient records, clinical notes, invoicing)?
- **Integration Cost & Complexity:** The architectural overhead of securely proxying API requests.

---

## 2. Top 3 UK-Compliant Platform Candidates

### 1. Cliniko
Cliniko is a highly popular practice management system globally, particularly strong in the UK and Australia for allied health (osteopaths, acupuncturists, physios).

- **Compliance:** Full UK GDPR compliance. Excellent data export and deletion tools.
- **API Capabilities:** Provides a very comprehensive, well-documented REST API. You can query `individual_appointments`, `practitioners`, `appointment_types`, and `available_times`.
- **EHR Features:** Full suite (charting, telehealth, billing, online payments via Stripe/Square).
- **Custom UI Feasibility:** **High.** Cliniko's API is designed for this exact use case. However, their API requires a secret API key that *cannot* be exposed in the browser, necessitating a backend proxy.
- **Cost:** Starts around £29/month per practitioner. No extra charge for API access.

### 2. Jane App
Jane is another dominant player in the allied health space, offering a beautifully designed backend for practitioners.

- **Compliance:** UK GDPR compliant. They have dedicated UK servers to ensure data residency compliance.
- **API Capabilities:** Jane *does* have an API, but it is heavily restricted and historically gated for "integration partners" rather than individual clinic websites wanting to build a custom booking flow from scratch.
- **EHR Features:** Exceptional (charting, billing, intake forms, insurance).
- **Custom UI Feasibility:** **Low to Medium.** Unless you secure developer access, you are typically forced to use their iframe embed or direct link, which defeats our goal of a 100% custom Framer Motion/Tailwind UI.
- **Cost:** Starts around £79/month.

### 3. Acuity Scheduling (by Squarespace)
Acuity is a generic, highly powerful scheduling engine. It is not an EHR, meaning you would need separate software for clinical notes.

- **Compliance:** UK GDPR compliant (requires signing their Data Processing Addendum).
- **API Capabilities:** Outstanding REST API and webhooks. Extremely developer-friendly with SDKs available.
- **EHR Features:** None. It handles scheduling, intake forms, and payments only.
- **Custom UI Feasibility:** **Very High.** The API is completely open on their "Powerhouse" tier, allowing you to fetch availability calendars and book appointments seamlessly via a custom frontend.
- **Cost:** To get API access and HIPAA/GDPR compliance tools, you need the Powerhouse plan (~£40/month).

---

## 3. Implementation Details: Fully Custom UI (Strategy 2)

Since we have decided to pursue a **Fully Custom UI**, we cannot make API calls directly from our React frontend. Doing so would expose the secret API keys to the public, leading to massive security and GDPR breaches.

We must introduce a **Backend Proxy** to securely communicate with the scheduling API (e.g., Cliniko or Acuity).

### Proposed Architecture

```mermaid
sequenceDiagram
    participant User as Patient (Browser)
    participant React as React Frontend (Vercel)
    participant Proxy as Serverless Backend (Vercel/Next.js)
    participant API as Scheduling API (Cliniko/Acuity)

    Note over User,React: 1. User browses services
    User->>React: Clicks "Book Acupuncture"
    React->>Proxy: GET /api/availability?serviceId=123
    Note over Proxy,API: Proxy attaches SECRET_API_KEY
    Proxy->>API: GET /v1/available_times?service_id=123
    API-->>Proxy: Returns JSON of time slots
    Proxy-->>React: Returns sanitized time slots
    React-->>User: Displays custom Tailwind Calendar
    
    Note over User,React: 2. User selects time & enters details
    User->>React: Submits Name, Email, Time
    React->>Proxy: POST /api/book (Patient Data)
    Proxy->>API: POST /v1/appointments (Payload + Secret Key)
    API-->>Proxy: Success (201 Created)
    Proxy-->>React: Success
    React-->>User: Displays Framer Motion Success Animation
```

### Complexity & Cost Analysis

**1. Infrastructure Complexity (High)**
- **Current State:** Harmony TCM is a static Single Page Application (SPA) built with Vite.
- **Required State:** We must migrate the project to a framework that supports Serverless API routes (like **Next.js**), or spin up a separate backend (like an Express.js server on Heroku/Render, or Supabase Edge Functions).
- *Recommendation:* Migrating from Vite to Next.js (App Router) is the cleanest path for a unified React codebase with secure API routes.

**2. Development Effort (High)**
- **UI Development:** Building a custom, accessible calendar picker, time slot selector, and multi-step booking form from scratch using React and Tailwind takes significant time (approx. 40-60 hours of dev time).
- **API Integration:** Handling timezone conversions (crucial for UK vs UTC server times), error states (what if a slot is booked while the user is filling out the form?), and rate limiting (approx. 20-30 hours).

**3. Financial Cost**
- **Scheduling Software:** ~£30 - £80 / month (Cliniko or Acuity).
- **Hosting:** Vercel (Free tier is usually sufficient, but Pro is $20/month if serverless function execution times exceed free limits).
- **Maintenance:** A custom UI requires ongoing maintenance if the underlying API (Cliniko/Acuity) introduces breaking changes.

---

## 4. Final Recommendation

If the primary goal is a **100% premium, custom UI** without compromising on UK GDPR health data compliance:

1. **Choose Cliniko:** It offers the best balance of a fully open, well-documented REST API *and* robust clinical management features (EHR) specifically tailored for UK allied health clinics. Acuity is great for the API, but lacks the clinical notes required for TCM practitioners.
2. **Migrate to Next.js:** To securely implement this custom UI, we need to migrate the current Vite project to Next.js. This allows us to write secure serverless functions (`/app/api/availability/route.ts`) to hide the Cliniko API keys from the browser.
3. **Phase the Rollout:** 
   - *Phase 1:* Build the backend proxy and fetch available times to display in a custom calendar.
   - *Phase 2:* Build the secure POST request to actually book the patient into the Cliniko system.