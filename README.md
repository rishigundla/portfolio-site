# rishikeshgundla.vercel.app

Portfolio site of Rishikesh Gundla. React, Vite and Tailwind, with every page prerendered to its own HTML file.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Local development server |
| `npm test` | Runs the Vitest suite, including the copy rules check on all content |
| `npm run build` | Client build, server build, then `scripts/prerender.mjs` writes one HTML file per address into `dist` |
| `npm run check:prerender` | Confirms every address has its file and its own title |
| `npx serve dist -l 5180` | Serves the built site locally |

## Where things live

- Content: `src/data/` (profile, experience, skills, projects, certifications, education)
- Addresses, page titles, descriptions and intros: `src/site/routes.js`
- Pages: `src/components/pages/`, shared frame: `src/components/layout/`
- Redirects (`/resume`, `/education`): `vercel.json`
- Link preview image: `public/og.png`, made from `scripts/og.html`

Vercel builds with `npm run build` and serves `dist`.
