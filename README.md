# Forge & Field — Marketing Site

Single-page marketing site for Forge & Field (Bangalore / Hyderabad software & AI engineering studio).

## Stack

- React + Vite + TypeScript
- Tailwind CSS v4 (Stitch “Kinetic Industrialism” tokens: Obsidian / Racing Red / Pure White)
- GSAP + ScrollTrigger (pinned hero, statement, services)
- Framer Motion (magnetic CTAs, card tilt)

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

> Folder path contains `&`. If npm script shims fail in cmd.exe, use PowerShell or the scripts already call `node ./node_modules/...` directly.

## Client brand assets

Current Client Work cards use logos/favicons under `public/work/`:

- Crederelink: `public/work/crederelink/` (from `Assets/Crederelink assets`)
- RAISE Lab Equipment: `public/work/raise/` (from `Assets/rle_logo.png`, plus cropped monogram favicon)

**REPLACE WITH REAL SCREENSHOT/RENDER** when product UI assets are available — do not fill with stock imagery or AI-generated placeholder art.

## Design source of truth

- `design/DESIGN.md` — Stitch design system
- `design/theme.json` — tokens
- `design/stitch-export.html` — original Stitch HTML export
- `PROJECT_RULES_website.md` — product/content guardrails

## Launch checklist

- Confirm Crederelink is comfortable being named publicly
- Replace case-study image slots with real assets
- Verify email and phone numbers are monitored
- Instagram / LinkedIn are placeholders until accounts exist — do not invent URLs
- Test scroll pin sequence on a real phone

## Hosting

- **Vercel (primary):** https://forge-and-field.vercel.app
- **GitHub Pages:** https://ranjith12022004.github.io/forge-and-field/

GitHub Pages builds on every push to `main` via `.github/workflows/deploy-pages.yml` (`GITHUB_PAGES=true` sets Vite `base` to `/forge-and-field/`). Vercel continues to deploy at site root.
