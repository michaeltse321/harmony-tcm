# Privacy & Security Notes — Harmony TCM

Updated: 2026-04-12

## Current State (Frontend-only Demo)
- The booking form on `/contact` simulates a successful submission and does not send data to a backend.
- No cookies or analytics are configured by default.

## If You Add Real Booking
If you connect the form to an email service or API, treat user details as sensitive.

Recommended minimum:
- Use HTTPS-only hosting (Vercel/Netlify default).
- Validate and sanitize inputs server-side.
- Avoid logging personal details in plaintext.
- Add a privacy policy page describing data usage, retention, and contact.

## Medical Disclaimer
Avoid claims that guarantee outcomes. Prefer language like:
- “commonly used for…”
- “may help support…”
- “many patients report…”
