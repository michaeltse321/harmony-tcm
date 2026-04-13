# Global DevSecOps Strategy (Harmony SaaS Ecosystem)

Because the Harmony TCM SaaS suite handles **Protected Health Information (PHI)** and operates under strict global data privacy laws (UK GDPR, EU GDPR, HIPAA, PDPA), **Security is treated as a first-class product feature**.

We employ a "Shift-Left" DevSecOps methodology, ensuring security checks happen continuously during development, rather than as an afterthought before deployment.

---

## 1. Continuous Integration (CI) Security Gates
Every Pull Request (PR) in the Turborepo must pass automated security gates before it can be merged into the `main` branch.

- **Static Application Security Testing (SAST):** We use tools like **Semgrep** or **CodeQL** to scan the Next.js and Node.js source code for OWASP Top 10 vulnerabilities (e.g., SQL Injection, XSS) on every commit.
- **Software Composition Analysis (SCA):** We use **Snyk** or **Dependabot** to continuously scan `package.json` dependencies for known CVEs. Any PR introducing a critical vulnerability is automatically blocked.
- **Secret Scanning:** Hardcoded secrets are strictly prohibited. Tools like **TruffleHog** scan every commit to ensure no `OPENAI_API_KEY`, Stripe tokens, or Supabase service keys are leaked into version control.

## 2. Infrastructure & Runtime Security
- **Infrastructure as Code (IaC) Scanning:** If using Terraform or Pulumi for AWS/Vercel provisioning, scripts are scanned via **Checkov** to prevent misconfigurations (e.g., leaving an S3 bucket public).
- **Web Application Firewall (WAF):** All Next.js applications sit behind the Vercel Edge Firewall, protecting against DDoS attacks and malicious bot traffic.
- **Database Security:** Supabase operates on a private subnet. All tables strictly enforce **Row Level Security (RLS)** to guarantee multi-tenant data isolation.

## 3. Data Privacy & Encryption
- **Application-Level Encryption (ALE):** While Supabase encrypts data at rest (AES-256) and in transit (TLS 1.3), highly sensitive fields (e.g., `clinical_notes.content`, `diagnostic_images.ai_analysis`) are encrypted *at the application layer* using `iron-webcrypto` before they are sent to the database. Even if a database administrator's credentials are compromised, the medical data remains unreadable.
- **Zero-Knowledge AI:** Any data sent to LLMs (OpenAI) goes through a scrubbing proxy that replaces Personally Identifiable Information (PII) with anonymous hashes. We exclusively use Enterprise APIs with Zero Data Retention policies.

## 4. Auditing & Incident Response
- **Audit Logging:** We utilize PostgreSQL triggers to create an immutable audit trail (`user_id`, `action`, `timestamp`, `ip_address`) for every `INSERT`, `UPDATE`, or `DELETE` on patient records.
- **SIEM Integration:** Logs are streamed to a centralized Security Information and Event Management (SIEM) tool (e.g., Datadog or AWS CloudTrail) to detect anomalous behavior (e.g., a practitioner downloading 500 patient records at 3 AM).
- **Penetration Testing:** We conduct annual manual penetration testing by a certified third party, supplemented by continuous Dynamic Application Security Testing (DAST) in our staging environments.