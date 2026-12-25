# Forge & Field

A responsive single-page marketing website for a software and AI engineering studio. The site combines a modular React layout with an industrial visual style and motion-driven navigation.

## Implementation

- Responsive hero, studio statement, service descriptions, project cards and contact section.
- GSAP and ScrollTrigger for scroll sequences, with reduced-motion handling.
- Framer Motion-assisted interactions, magnetic buttons and card tilt effects.
- Design tokens and reference screens in `design/`, with content managed in `src/data/content.ts`.

**Stack:** React, TypeScript, Vite, Tailwind CSS, GSAP, Framer Motion.

## Development

```bash
npm ci
npm run dev
npm run lint
npm run build
```

Use `npm run preview` to preview the production bundle.

Vite supports a root deployment or a GitHub Pages project subpath through `GITHUB_PAGES=true`. The repository includes a GitHub Pages build workflow and Vercel configuration.

Before publishing, confirm case-study assets and client references are approved, verify contact links, and test the animation sequences on mobile devices.
