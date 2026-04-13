# System Architecture & Design: ZenDesk Reception

This document outlines the technical architecture for the "ZenDesk Reception" SaaS, an AI-powered voice and SMS virtual assistant for wellness clinics, built for global expansion.

## 1. High-Level Architecture
- **Frontend:** Next.js (App Router) + Tailwind CSS (Admin Dashboard for practitioners).
- **Backend/Database:** Supabase (PostgreSQL + RLS + Edge Functions).
- **Telecom Provider:** Twilio (Voice Webhooks, SMS, SIP Trunking).
- **AI Voice Engine:** OpenAI Realtime API (for low-latency voice conversations) + Whisper (for voicemails).
- **AI Text Engine:** GPT-4 (for SMS triage and intent parsing).

## 2. Multi-Region Telecom & Database Deployment
To ensure low latency (crucial for natural voice conversations) and strict data residency compliance:

- **UK Market (Phase 1):**
  - Supabase Database hosted in `eu-west-2` (London) for UK GDPR.
  - Twilio UK local numbers (+44).
  - Vercel Serverless Functions hosted in London Edge regions.
- **EU Expansion (Phase 2):**
  - New Supabase instance in `eu-central-1` (Frankfurt).
  - Twilio EU local numbers (+33, +49).
- **US Expansion (Phase 3):**
  - New Supabase instance in `us-east-1` (N. Virginia) with a signed HIPAA BAA.
  - Twilio US local numbers (+1) and A2P 10DLC registration.
- **Asia Expansion (Phase 4):**
  - New Supabase instance in `ap-southeast-1` (Singapore).
  - Twilio regional numbers or integrations with WhatsApp Business API/WeChat.

*Note: The Next.js app dynamically routes API requests to the correct regional Supabase instance based on the clinic's registration country.*

## 3. AI Voice Agent Flow (Inbound Call)

When a patient calls the clinic's Twilio number:

1. **Incoming Call:** Twilio receives the call and sends an HTTP POST request (Webhook) to our Next.js API route (`/api/voice/incoming`).
2. **Greeting:** The backend returns TwiML (Twilio Markup Language) instructing Twilio to play a greeting (e.g., *"Hello, you've reached Harmony TCM. I'm the virtual assistant..."*) using a localized, natural AI voice (e.g., Google WaveNet or Amazon Polly, or streaming directly from OpenAI Realtime API).
3. **Speech Recognition:** The patient speaks. Twilio streams the audio to the Next.js backend, which forwards it to the OpenAI Whisper API for transcription.
4. **Intent Parsing (LLM):** The transcript is sent to GPT-4 with the clinic's specific knowledge base injected into the system prompt (e.g., hours, pricing, location).
5. **Response Generation:** GPT-4 generates a response (e.g., *"Our initial consultation is £95. I can text you a link to book that right now. Would you like that?"*).
6. **Text-to-Speech:** The response is sent back to Twilio as TwiML `<Say>` or a streamed audio blob, and played to the caller.
7. **Action Trigger:** If the caller says "Yes", the backend triggers an SMS via the Twilio API (`/api/sms/send`) containing the booking link.

## 4. SMS Triage Flow (Inbound Text)

When a patient texts the clinic's Twilio number:

1. **Incoming SMS:** Twilio receives the text and sends a Webhook to `/api/sms/incoming`.
2. **Intent Parsing:** The backend sends the text to GPT-4 to determine the intent (e.g., "Late Arrival", "Cancellation", "FAQ", "Medical Question").
3. **Automated Response:** If the intent is an FAQ or a standard update (e.g., "I'm running 5 minutes late"), the AI drafts a polite response and sends it back via Twilio.
4. **Human Escalation:** If the intent is a "Medical Question" (e.g., *"My back hurts worse today, should I ice it?"*), the AI does *not* answer. Instead, it replies: *"I'm the virtual assistant, let me pass this on to your practitioner."* and flags the message in the practitioner's Supabase dashboard for manual review.

## 5. Database Schema (PostgreSQL)

1. **`phone_numbers`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants)
   - `phone_number` (String, e.g., "+447123456789")
   - `country_code` (String, e.g., "GB")
   - `twilio_sid` (String)

2. **`call_logs`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants)
   - `patient_id` (UUID, FK -> patients, Optional)
   - `direction` (Enum: 'inbound', 'outbound')
   - `status` (Enum: 'completed', 'missed', 'voicemail')
   - `duration_seconds` (Int)
   - `transcript` (Text, encrypted)
   - `recording_url` (String, Optional)
   - `created_at` (Timestamp)

3. **`sms_messages`**
   - `id` (UUID, PK)
   - `tenant_id` (UUID, FK -> tenants)
   - `patient_id` (UUID, FK -> patients, Optional)
   - `direction` (Enum: 'inbound', 'outbound')
   - `body` (Text, encrypted)
   - `status` (Enum: 'sent', 'delivered', 'failed', 'received')
   - `created_at` (Timestamp)

## 6. Security & Privacy (UK Focus)
- **Call Recordings:** If enabled, call recordings must be securely stored in Supabase with RLS policies restricting access to the specific `tenant_id`.
- **Right to be Forgotten:** We must implement an automated cron job that deletes call recordings and transcripts older than 30 days (unless explicitly saved to the clinical note by the practitioner) to comply with UK GDPR data minimization principles.
- **Encryption:** The `transcript` and `body` fields in the database must be encrypted at the application level (ALE) to protect sensitive medical conversations from database administrators.


## X. Security & DevSecOps Architecture
This system implements the [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md) at the architectural level:
- **CI/CD Security Gates:** GitHub Actions enforce ESLint security plugins, Snyk for dependency scanning, and Trivy for container vulnerabilities.
- **Runtime Security:** Vercel Edge Firewall protects against DDoS and OWASP Top 10 threats. Supabase enforces Row Level Security (RLS) at the PostgreSQL database level.
- **Application-Level Encryption (ALE):** All sensitive fields (e.g., PII, medical data) are encrypted at the application layer before reaching the database using `iron-webcrypto`.
- **Centralized Security Logging:** Integration with real-time SIEM (Security Information and Event Management) for anomaly detection and audit logging.