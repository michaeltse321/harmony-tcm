# SaaS PRD: ZenDesk Reception (AI Voice & SMS Agent)

## 1. Product Vision
To provide a 24/7 AI-powered receptionist for solo wellness practitioners and small clinics. ZenDesk Reception ensures no phone call goes unanswered while the practitioner is in the treatment room, acting as a smart concierge that can answer FAQs, triage SMS messages, and drive callers to the online booking widget.

## 2. Target Audience & Market Phasing
- **Phase 1 (UK Market):** Initial rollout with UK local phone numbers (+44) and natural British English AI voice models.
- **Phase 2 (EU Market):** Expand to the EU with multilingual AI support (French, German, Spanish) and localized phone numbers.
- **Phase 3 (US Market):** Rollout with US local numbers (+1) and American English accents, requiring strict HIPAA compliance for voice recordings.
- **Phase 4 (Asia Market):** Localization for Mandarin, Japanese, and Korean voice models, integrating with regional messaging apps (e.g., WhatsApp, WeChat, Line) alongside standard SMS.

## 3. Core Feature List

### A. AI Voice Agent (Inbound Calls)
- **Smart Answering:** The AI answers missed calls with a natural, soothing voice (e.g., *"Hello, you've reached Harmony TCM. I'm the virtual assistant. How can I help you today?"*).
- **FAQ Handling:** The AI is trained on the clinic's specific knowledge base (e.g., opening hours, pricing, insurance accepted, location).
- **Booking Handoff:** If the caller wants to book, the AI seamlessly transitions the conversation to an SMS link (e.g., *"I can text you a secure link to our booking calendar right now. Would you like that?"*).

### B. SMS Triage (Two-Way Messaging)
- **Automated Responses:** If a patient texts the clinic number (e.g., *"I'm running 10 minutes late"* or *"Where do I park?"*), the AI parses the intent and replies instantly based on the clinic's rules.
- **Practitioner Dashboard:** A unified inbox where the practitioner can review AI conversations and manually take over a chat if a patient asks a complex medical question.

### C. Outbound Reminders & Reactivation
- **Appointment Reminders:** Automated SMS reminders sent 24/48 hours before an appointment to reduce no-shows.
- **Reactivation Campaigns:** (Integration with Aura Scheduler) The AI identifies patients who haven't booked in 6 weeks and sends a warm, personalized text message to check in.

## 4. Compliance & Privacy (Global Strategy)
- **Voice Recordings (GDPR/HIPAA):** Call recordings and transcripts are considered highly sensitive. The AI must explicitly state it is a virtual assistant and inform the caller that the conversation is being recorded for quality purposes. Recordings must be auto-deleted after 30 days (Right to be Forgotten).
- **Telecom Regulations:** Must comply with UK Ofcom regulations for virtual numbers, US A2P 10DLC for SMS marketing, and equivalent regional laws.

## 5. Success Metrics
- **Call Capture:** Reduce missed calls to 0%.
- **Conversion Rate:** 30% of callers handled by the AI successfully click the SMS booking link and schedule an appointment.


## X. Security & DevSecOps
To ensure enterprise-grade security and compliance (HIPAA/GDPR), this product adheres to the global [Harmony DevSecOps Strategy](../_shared-core/DEVSECOPS.md).
- **Shift-Left Security:** Automated SAST and SCA scans block PRs with vulnerabilities.
- **Secret Management:** Strict prohibition of hardcoded secrets, enforced by automated scanning.
- **Data Privacy:** Strict Role-Based Access Control (RBAC) and data minimization principles are applied to all features.
- **Penetration Testing:** Annual manual penetration testing and continuous DAST in staging environments.