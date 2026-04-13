# Design System — Harmony TCM

Updated: 2026-04-12

## 1. Brand Direction
Premium, calm, and editorial: wabi-sabi warmth with modern clarity. The experience should feel like a quiet, confident clinic, not an “app UI kit”.

## 2. Color Palette
Defined in [tailwind.config.js](../tailwind.config.js).
- Sage: `#7BA05B` (primary accent)
- Beige: `#F5F5DC` (base background)
- Charcoal: `#2F4F4F` (primary text / dark sections)
- Gold: `#D4AF37` (micro-accent)

Usage rules:
- Use beige/white as the dominant surface.
- Use sage for CTAs, links, and highlights.
- Use charcoal for contrast sections (e.g., footer).
- Gold should be minimal and used as “jewelry”, not a fill.

## 3. Typography
Loaded in [index.html](../index.html).
- Headlines: “Playfair Display” (serif)
- Body/UI: “Inter” (sans)

Guidelines:
- Large, fluid headline scaling is allowed on hero and section titles.
- Body text should remain readable on mobile: aim for `text-base` to `text-lg`.

## 4. Layout & Spacing
- Desktop-first composition with strong mobile adaptation.
- Touch targets on mobile: avoid small buttons and dense link lists.
- Use generous whitespace to convey calm and trust.

## 5. Motion Language
- Timing: slow-to-medium, eased reveals.
- Use scroll-based parallax sparingly and only when it reinforces depth (e.g. Home hero).
- Avoid jittery micro-interactions; prioritize a few high-impact moments.

## 6. Imagery Direction
Mood: warm, natural, textured.
- Materials: bamboo, stone, ceramic, paper, linen, wood.
- Lighting: diffused sunlight, soft shadows.
- Composition: minimal objects, editorial framing.

## 7. Interaction Notes
Custom cursor:
- Enabled on desktop with fine pointer devices.
- Disabled automatically on touch devices.

Noise overlay:
- A subtle grain layer applied at the layout level to make the UI feel tactile.

## 8. Accessibility
- Keep contrast high for all body text.
- Ensure focus states remain visible (don’t rely solely on cursor effects).
- Avoid conveying meaning with color alone (pair with text/shape).
