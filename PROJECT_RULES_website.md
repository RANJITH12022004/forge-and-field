# Forge & Field — Marketing Website
## Project Rules, Knowledge Base & Design System
### Always read this file before making any change. This is a separate repo/project from the Crazy Monkey restaurant demo app — do not mix them.

---

## 1. WHAT THIS PROJECT IS

The public marketing website for **Forge & Field**, a software and AI engineering studio based in Bangalore and Hyderabad. This is the first thing a lead (SMB owner or a more sophisticated client like a fintech company) sees before ever talking to a human. It exists to do two jobs: look premium enough to sit next to a fintech client's brand, and make it dead simple to get in touch. Nothing else. No blog, no pricing page, no product showcase beyond two case studies — single page, done well.

This is explicitly NOT the same codebase as the Crazy Monkey restaurant demo app. Keep them in separate repos/projects. Do not let Cursor bolt this onto that codebase even if it seems convenient.

---

## 2. LOCKED TECH STACK

- **Frontend:** React + Vite + TypeScript
- **Animation:** GSAP + ScrollTrigger for scroll-pinned sections and scroll-driven transforms. Framer Motion is acceptable specifically for cursor-following/magnetic buttons and card-tilt interactions if easier to wire than GSAP for those.
- **Styling:** Tailwind CSS, built on top of the design tokens below (imported from the approved Stitch theme)
- **Hosting:** Vercel (matches the rest of the studio's deployment approach — see Section 8)
- **No CMS, no backend database.** This is a static marketing site. Contact form (if built) should use a simple form handler (e.g. Formspree-style) or a `mailto:` link — do not build custom backend infrastructure for a one-pager.

Do not introduce a state manager, a component library beyond what's needed for the interactions specified, or any backend service. If it's not listed here, don't add it without asking.

---

## 3. BRAND & POSITIONING

**Company:** Forge & Field
**What we do:** Design and build the specific system a business actually needs — custom software, AI integration, operational tooling, and automation — for businesses that have a real bottleneck and need a working fix, not a generic platform they'll half-use.

**Core belief statement (used verbatim in the site's statement section):**
"We don't sell software. We solve the problem you actually have."

**Tone:** Confident, precise, restrained. Never "startup-cute," never over-explains. Big bold statements, generous whitespace, let the work (Cortex, Crederelink) carry the credibility — don't oversell in copy.

---

## 4. DESIGN SYSTEM (STRICT — DO NOT DEVIATE)

**Color palette:**
- Dominant background: near-black `#0A0A0A`
- Secondary dominant: saturated red `#E10600` (Ducati/Ferrari register — not pink-red, not orange-red), used as full-bleed backgrounds for statement/impact sections, not scattered as small accents
- White `#FFFFFF` — typography, thin dividers, sparse UI chrome only
- **No third color, ever.** No blue, no gray gradients, no soft pastel accents. If Cursor or Stitch suggests adding a neutral gray for "readability," reject it — the contrast is intentional.

**Typography:**
- Bold geometric sans-serif (SF Pro / Helvetica Neue / Inter equivalent), Apple-keynote scale headlines (clamp 56px–120px on hero)
- Mixed bold/thin weight within the same headline for rhythm (Apple's signature move)
- Minimal body copy — one bold idea per section, not paragraphs

**Depth/interaction style:**
- 3D perspective tilt on cards (max 6-8 degrees, mouse-position-driven)
- Scroll-pinned sections for the services reveal (Apple product-page style)
- Magnetic buttons on all primary CTAs
- Physics-based/spring easing on all micro-interactions — no linear or robotic ease-in-out
- Hard-edged or angular section transitions between black/red full-bleed sections — NOT soft gradient blends

**Imagery — critical rule:**
- No generic AI-style flat icon sets, no repetitive line-icon grids, no stock "business people" photography, no placeholder illustration blobs
- Case study cards get clearly marked image slots for real screenshots/renders, added manually later — never auto-filled with stock or AI-generated placeholder art
- If minimal iconography is unavoidable (nav, small marks), keep it to single-line geometric marks, not a matched icon set

---

## 5. SITE CONTENT (locked copy — see full Cursor build prompt for section-by-section detail)

- **Services (4, broadened beyond restaurant-tech):** Custom Software, AI Integration, Operations Dashboards, Process Automation
- **Case studies (2):**
  - Crederelink Fintech (crederelinkfintech.com) — active, ongoing engagement, general/professional description only, no confidential specifics
  - RAISE Lab Equipment — "Cortex," a pharma-compliant (21 CFR Part 11) production and warehouse management system
- **Contact:**
  - Email: weareforgeandfield@gmail.com
  - Phone: +91 99450 68803 and +91 63602 86938
  - Instagram / LinkedIn: not live yet — use clearly marked placeholder links, never fabricate URLs or handles

---

## 6. GUARDRAILS — WHAT NOT TO BUILD OR INVENT

- Do not fabricate client metrics, testimonials, or additional case studies beyond the two listed
- Do not invent social media URLs — placeholder/disabled links only until real accounts exist
- Do not add a blog, pricing page, or multi-page navigation — single page only
- Do not soften the black/red/white palette with a "safer" neutral accent color
- Do not fill image slots with stock photography or AI-generated placeholder art — leave them empty/marked, to be replaced with real assets
- Do not build backend infrastructure (database, auth, CMS) for what is a static marketing page

---

## 7. MOBILE / PERFORMANCE

All 3D tilt, scroll-pin, and magnetic-button interactions must degrade gracefully on mobile:
- Tilt-on-hover → tap-triggered subtle scale/lift instead
- Scroll-pinned sections → simpler fade/translate sequence, since complex perspective transforms are expensive and janky on mobile browsers
- This site will be shown to clients on phones during pitches as often as viewed on desktop — mobile is not an afterthought, test it as rigorously as desktop.

---

## 8. HOSTING

Vercel, same reasoning as the Crazy Monkey app: one-command deploy from the Vite repo, free `*.vercel.app` subdomain (or attach a real domain once purchased), instant rollback, environment variable support if a form handler needs an API key. Not GitHub Pages — no serverless/env var support needed for a static site to look clean and trustworthy pre-launch.

---

## 9. BEFORE LAUNCH CHECKLIST

- Confirm with Crederelink Fintech that they're comfortable being named as an active client before this goes live — active fintech clients sometimes have NDAs that block even a logo/name mention
- Replace all case-study image slots with real screenshots/renders — do not launch with placeholder art
- Verify both phone numbers and the email are correct and monitored
- Instagram/LinkedIn links should either point to real live accounts or be visually disabled — a dead link on a premium site undercuts the whole point
- Test the full scroll-interaction sequence on at least one real mobile device, not just browser dev tools
