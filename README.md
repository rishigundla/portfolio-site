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
- Sections of the one page: `src/components/sections/`, shared frame: `src/components/layout/`
- Redirects (`/resume` to the PDF, old `/contact` links to the home page): `vercel.json`
- Official tool and profile logos: `public/logos/`, looked up through `src/site/logos.js`
- Project card thumbnails: `public/projects/thumbs/`, 800 px wide copies. To rebuild them after changing a screenshot, put any GitHub hosted original in `scripts/thumb-sources/<slug>.png`, then run `node scripts/thumb-manifest.mjs` and `powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-thumbs.ps1` (Windows)
- Link preview image: `public/og.png`, made from `scripts/og.html`

Vercel builds with `npm run build` and serves `dist`.
