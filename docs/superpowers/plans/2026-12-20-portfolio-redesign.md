# Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild rishikeshgundla.vercel.app as a calm, light, multi page site where every section and every project popup has its own prerendered address.

**Architecture:** React 19 + Vite + Tailwind stay. React Router 7 (library mode) drives the pages. A Vite SSR build of `src/entry-server.jsx` exposes `render(url)`, and `scripts/prerender.mjs` writes one HTML file per address with its own title, description and preview tags. The client hydrates that HTML. All content lives in plain data modules under `src/data/`, guarded by a copy rules test.

**Tech Stack:** React 19, Vite 8, Tailwind 3, react-router 7.18, Vitest 5, @testing-library/react 16, jsdom, Vercel static hosting.

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-redesign-design.md` (read it before any task). Approved mockups: `C:/Users/Rishi/Documents/portfolio-redesign-review/.superpowers/brainstorm/1789-1797760583/content/` (`home-style-v4.html`, `experience.html` option A, `skills-v3.html`, `core-stack.html` option 3, header and tabs in `projects-databricks.html`).

## Global Constraints

- Copy in every prose string: no `—`, `–`, `;`, no hyphen between two words, no contractions. `+` is allowed (`6+ years`). URLs, slugs, class names and code are exempt.
- Title on the site: "Senior Business Intelligence Engineer" (tiles may say "Senior BI Engineer"). No target role names in the headline or summary. No Python claims. No numbers or metrics in job bullets.
- Contact: `gundlarishikesh@gmail.com`, `https://linkedin.com/in/rishikeshgundla`, `https://github.com/rishigundla`, `https://public.tableau.com/app/profile/rishikeshgundla`.
- Resume PDF path: `/Rishikesh_Gundla_Resume.pdf` (file in `public/`, never replaced by this plan).
- Colours: page `#f3f5f7`, panel `#ffffff`, line `#e2e8f0`, ink `#0f172a`, body `#334155`, muted `#64748b`, accent `#0f766e`, chip bg `#ecfdf9`, chip line `#c7ebe4`, chip ink `#115e59`. Panel radius 12 px.
- Motion: none. Only links and buttons change colour on hover, and project cards change border colour on hover. No framer motion, no CSS animations or transitions on transform.
- Light only. No theme toggle.
- Site URL constant: `https://rishikeshgundla.vercel.app`.
- Nothing is merged to `main`, pushed or deployed. Work stays on branch `redesign-portfolio` in this worktree.
- Approval gates: Tasks 2 and 3 stop for Rishi's approval of copy. A subagent never approves on his behalf. It hands the table back to the controller, who shows Rishi and waits.

## Review Focus

1. A project address with an unknown slug, or a real slug under the wrong category (`/projects/sql/aviation-analytics-declarative-pipeline`): expect the not found page with status 404, never a blank grid or a crash. Test in Task 5.
2. Trailing slash or capitals (`/skills/`, `/Projects/Databricks`): expect the same page as the canonical address. Test in Task 3.
3. Copy link where the clipboard API is missing or rejects (plain http, old browser, permission denied): expect the button to show "Copy failed" and the address as selectable text, never an uncaught error. Test in Task 4.
4. Closing a project popup with Escape, the close button, or a click on the backdrop: expect navigation to `/projects/<category>` with the grid still showing. Test in Task 8.
5. A project thumbnail that fails to load (GitHub raw images are remote): expect the existing fallback block, not a broken image icon. Test in Task 8.

---

## File Structure

| Path | Responsibility |
| --- | --- |
| `src/site/copyRules.js` | `findCopyViolations(text)` |
| `src/site/slug.js` | `slugify(text)` |
| `src/site/routes.js` | Address table, page copy, `getRoute`, `allPaths`, `headFor` |
| `src/site/usePageMeta.js` | Client side title and description updates |
| `src/data/profile.js` | Name, role, summary, contact, home tiles |
| `src/data/experience.js` | Jobs and bullets |
| `src/data/skills.js` | Core stack and the five groups |
| `src/data/projects.js` | Projects with `slug` and `category` |
| `src/data/certifications.js`, `src/data/education.js` | Credentials and degrees |
| `src/components/layout/*` | `Layout`, `TopBar`, `Footer`, `PageHeader`, `CopyLinkButton`, `ScrollManager` |
| `src/components/pages/*` | One file per page, plus `projects/ProjectCard.jsx`, `projects/ProjectModal.jsx` |
| `src/App.jsx` | Route table |
| `src/entry-client.jsx`, `src/entry-server.jsx` | Hydrate and server render |
| `scripts/prerender.mjs`, `scripts/check-prerender.mjs`, `scripts/og.html` | Static output, its check, the preview image source |
| `vercel.json` | Redirects and trailing slash rule |

Tests sit next to the code as `*.test.js` or `*.test.jsx`.

---

### Task 1: Tooling and test harness

**Files:**
- Modify: `package.json`, `vite.config.js`
- Create: `src/test/setup.js`, `src/site/smoke.test.js`

**Interfaces:**
- Produces: `npm test` (runs `vitest run`), jsdom as the default test environment, `@testing-library/jest-dom` matchers.

- [ ] **Step 1:** `npm install react-router@^7.18.8` and `npm install -D vitest@^5.1.2 @testing-library/react@^16.3.3 @testing-library/jest-dom @testing-library/user-event jsdom@^31.3.0`. `npm uninstall framer-motion @fontsource/jetbrains-mono @fontsource/source-serif-4 @fontsource/space-grotesk`.
- [ ] **Step 2:** Add `"test": "vitest run"` to scripts. In `vite.config.js` add `test: { environment: 'jsdom', setupFiles: ['./src/test/setup.js'], css: false }`. `setup.js` imports `@testing-library/jest-dom/vitest`.
- [ ] **Step 3:** Write `smoke.test.js` with `expect(1 + 1).toBe(2)`. Run `npm test`. Expected: 1 passed. (The old components still import framer motion, so `npm run build` is expected to fail until Task 11. Do not fix that here.)
- [ ] **Step 4:** Commit `chore: add router and test harness, drop motion and font packages`.

### Task 2: Copy rules and the data layer (approval gate)

**Files:**
- Create: `src/site/copyRules.js`, `src/site/copyRules.test.js`, `src/site/slug.js`, `src/data/*.js`, `src/data/data.test.js`

**Interfaces:**
- Produces:
  - `findCopyViolations(text: string): string[]` returns a reason per violation (`"em dash"`, `"en dash"`, `"semicolon"`, `"hyphenated words: data-driven"`, `"contraction: don't"`). Hyphen rule: `/\b[A-Za-z]+-[A-Za-z]+\b/`. Contraction rule matches `n't` endings and `I'm I've I'd I'll you're you've you'll we're we've we'll they're they've it's that's there's what's here's let's who's`, with straight or curly apostrophes. Possessive `'s` on other words passes.
  - `slugify(text: string): string` lower case, non alphanumerics to single `-`, trimmed.
  - `profile` = `{ name, role, roleShort, company, photo, lead, summary: string[3], email, linkedin, github, tableauPublic, resume, tiles: { experience, recognition: { label, href }, coreStack: string[] } }`.
  - `experience` = `Array<{ company, roles: Array<{ title, dates, bullets: string[], visible: number | 'all' }>, skills?: string[] }>`, newest first.
  - `skills` = `{ core: Array<{ name, years, use }>, groups: Array<{ name, items: string[] }> }`.
  - `projects` = `Array<{ slug, category: 'databricks' | 'sql' | 'power-bi' | 'tableau', title, description, tags, thumbnail, projectLink, problem?, approach?, impact?, color }>`. `slug = slugify(title)`.
  - `certifications`, `education`: the current arrays from `Certifications.jsx` and `Education.jsx`, moved as is.

- [ ] **Step 1: Write the failing tests**

```js
// copyRules.test.js
expect(findCopyViolations('Built pipelines on Databricks.')).toEqual([])
expect(findCopyViolations('a — b')).toContain('em dash')
expect(findCopyViolations('2016 – 2020')).toContain('en dash')
expect(findCopyViolations('one; two')).toContain('semicolon')
expect(findCopyViolations('data-driven work')).toContain('hyphenated words: data-driven')
expect(findCopyViolations('I don’t')).toContain('contraction: don’t')
expect(findCopyViolations("Rishi's work, 6+ years")).toEqual([])

// data.test.js
// allProse() is a helper inside this test file that collects these fields:
// summary, lead, bullets, project title, description,
// problem, approach, impact, skills use lines, certification titles, education fields
for (const text of allProse()) expect(findCopyViolations(text), text).toEqual([])
expect(experience[0].company).toBe('Nutanix')
expect(experience[0].roles[0].bullets).toHaveLength(11)
expect(experience[0].roles[0].visible).toBe('all')
const sp = experience.find(j => j.company === 'ScatterPie Analytics')
expect(sp.roles.map(r => r.title)).toEqual(['Data Analyst', 'Junior Data Analyst'])
expect(sp.roles[0].bullets).toHaveLength(4)
expect(sp.roles[1].bullets).toHaveLength(2)
expect(projects.filter(p => p.category === 'databricks')).toHaveLength(11)
expect(new Set(projects.map(p => p.slug)).size).toBe(projects.length)
expect(skills.groups.map(g => g.name)).toEqual(['Lakehouse & Data Engineering', 'Data Modeling & Governance', 'DevOps & Optimization', 'BI & Visualization', 'AI & Productivity'])
expect(education[1].field).toBe('Electronics and Telecommunication Engineering')
expect(profile.email).toBe('gundlarishikesh@gmail.com')
```

- [ ] **Step 2:** Run `npm test`. Expected: FAIL (modules missing).
- [ ] **Step 3: Implement `copyRules.js` and `slug.js`.** Run the copy rules tests only. Expected: PASS.
- [ ] **Step 4: Write the data modules.** Sources, word for word:
  - Experience bullets and dates: `C:/Users/Rishi/Documents/resume-builder/general-resume-2026-12/profiles/naukri.md` (Employment section, approved). `visible`: Nutanix `'all'`, every other role `2`. Nutanix `skills`: `['Databricks', 'PySpark', 'SQL', 'Unity Catalog', 'Power BI', 'Tableau', 'Genie Agents']`.
  - Skills groups: `C:/Users/Rishi/Documents/resume-builder/general-resume-2026-12/tools/build_final.py` `SKILLS`, items split on `, `. Group names use `&` as on the resume.
  - Core stack, exact:

    | name | years | use |
    | --- | --- | --- |
    | Databricks | 2+ yrs | Medallion pipelines, Unity Catalog governance, Metric Views and Genie Agents. |
    | PySpark | 2+ yrs | Batch and streaming transformations with Spark Declarative Pipelines. |
    | SQL | 6+ yrs | Star schemas, Gold fact and dimension tables, and SCD Type 2 history. |
    | Tableau | 5+ yrs | Data storytelling dashboards, Tableau Server, and Viz of the Day work. |
    | Power BI | 3+ yrs | Data models with DAX and Power Query, and enterprise dashboards. |

  - Profile, exact: `lead` "I build the pipeline, the data model, and the dashboard."; `summary` = the three paragraphs in `home-style-v4.html`; `role` "Senior Business Intelligence Engineer"; `roleShort` "Senior BI Engineer"; `company` "Nutanix"; `tiles.experience` "6+ years"; `tiles.recognition` `{ label: 'Tableau Viz of the Day', href: tableauPublic }`; `tiles.coreStack` `['Databricks', 'PySpark', 'SQL', 'Tableau', 'Power BI']`.
  - Projects, certifications, education: move the arrays out of the current components, add `slug` and `category` (`'Power BI'` becomes `'power-bi'`). Fix the Education degree and the en dashes in periods (`December 2021 to January 2023`, `2016 to 2020`). Fix the Tableau Public URLs to `/app/profile/`.
- [ ] **Step 5:** Run `npm test`. The project copy will fail the copy rules (hyphens, em dashes, "Delta Live Tables"). For every failing project field, write a before and after table: remove hyphens and dashes, rename Delta Live Tables or DLT to Spark Declarative Pipelines, keep the meaning, change nothing else. **STOP: hand the table to the controller. Rishi approves or edits it.** Apply exactly the approved text.
- [ ] **Step 6:** Run `npm test`. Expected: all PASS.
- [ ] **Step 7:** Commit `feat: content data modules with copy rules`.

### Task 3: Address table, page copy and metadata (approval gate)

**Files:**
- Create: `src/site/routes.js`, `src/site/routes.test.js`, `src/site/usePageMeta.js`

**Interfaces:**
- Consumes: `projects`, `profile`, `findCopyViolations` (Task 2).
- Produces:
  - `SITE_URL = 'https://rishikeshgundla.vercel.app'`
  - `CATEGORIES = [{ key: 'databricks', label: 'Databricks' }, { key: 'sql', label: 'SQL' }, { key: 'power-bi', label: 'Power BI' }, { key: 'tableau', label: 'Tableau' }]`
  - `getRoute(pathname: string): Route | null` where `Route = { path, kind: 'home' | 'experience' | 'projects' | 'project' | 'skills' | 'certifications' | 'contact', title, description, intro?, category?, project? }`. Case insensitive, trailing slash ignored, returns `null` for unknown addresses and for a slug whose project is in another category.
  - `allPaths(): string[]` every canonical address in spec 5.3 except `/resume` and `/education` (those are redirects).
  - `headFor(route: Route | null): string` returns `<title>`, `meta description`, `link canonical`, `og:title`, `og:description`, `og:url`, `og:type website`, `og:image ${SITE_URL}/og.png`, `twitter:card summary_large_image`. For `null`: title "Page not found | Rishikesh Gundla" and `<meta name="robots" content="noindex">`.
  - `usePageMeta(route)` sets `document.title` and the description meta on the client.

- [ ] **Step 1: Write the failing tests**

```js
expect(allPaths()).toHaveLength(10 + projects.length) // 6 pages + 4 category tabs + one per project
expect(getRoute('/skills/')).toEqual(getRoute('/skills'))
expect(getRoute('/Projects/Databricks').path).toBe('/projects/databricks')
const slug = projects.find(p => p.category === 'databricks').slug
expect(getRoute(`/projects/databricks/${slug}`).kind).toBe('project')
expect(getRoute(`/projects/sql/${slug}`)).toBeNull()
expect(getRoute('/projects/databricks/nope')).toBeNull()
expect(getRoute('/nope')).toBeNull()
const routes = allPaths().map(getRoute)
expect(new Set(routes.map(r => r.title)).size).toBe(routes.length)
for (const r of routes) {
  expect(r.title).not.toMatch(/[&<>"]/)
  expect(r.description.length).toBeLessThanOrEqual(160)
  expect(findCopyViolations(r.title + ' ' + r.description + ' ' + (r.intro ?? ''))).toEqual([])
}
expect(headFor(getRoute('/skills'))).toContain('<link rel="canonical" href="https://rishikeshgundla.vercel.app/skills">')
expect(headFor(null)).toContain('noindex')
```

- [ ] **Step 2:** Run `npm test src/site/routes.test.js`. Expected: FAIL.
- [ ] **Step 3: Implement `routes.js`** with this draft copy. Titles use ` | ` before the name (shown escaped in the table). Project pages use `"<project title> | Rishikesh Gundla"` and the project description cut at a word boundary to 160 characters.

  | Address | Title | Description | Intro |
  | --- | --- | --- | --- |
  | `/` | Rishikesh Gundla \| Senior Business Intelligence Engineer | Senior Business Intelligence Engineer at Nutanix. Databricks pipelines, governed data models, and Power BI, Tableau and AI/BI dashboards. | none |
  | `/experience` | Experience \| Rishikesh Gundla | Six years across SaaS, analytics consulting, and ad tech at Nutanix, phData, ScatterPie Analytics and Media.net. | Six years across SaaS, analytics consulting, and ad tech. |
  | `/projects` | Projects \| Rishikesh Gundla | Databricks pipelines, SQL analysis, and Power BI and Tableau dashboards, each linked to its code or live dashboard. | Every project links to its code or its live dashboard. |
  | `/projects/databricks` | Databricks projects \| Rishikesh Gundla | End to end Medallion pipelines built with PySpark, Spark Declarative Pipelines, Auto Loader and Unity Catalog. | End to end Medallion pipelines built with PySpark, Spark Declarative Pipelines, Auto Loader and Unity Catalog. Every project links to its GitHub repo with code and architecture. |
  | `/projects/sql` | SQL projects \| Rishikesh Gundla | Real world SQL analysis projects with complex joins, window functions and CTEs on Databricks SQL. | Real world SQL analysis projects with exploratory data analysis, complex joins, window functions and CTEs on Databricks SQL. |
  | `/projects/power-bi` | Power BI projects \| Rishikesh Gundla | Interactive Power BI dashboards with custom visuals, DAX measures, drill through pages and custom tooltips. | Interactive Power BI dashboards designed in Figma, with custom visuals, DAX measures, drill through pages and custom tooltips. Each one opens live. |
  | `/projects/tableau` | Tableau projects \| Rishikesh Gundla | Data storytelling dashboards published on Tableau Public, including Tableau Viz of the Day features. | Data storytelling dashboards published on Tableau Public, including Tableau Viz of the Day features. |
  | `/skills` | Skills \| Rishikesh Gundla | Core stack and every skill by area, from Databricks pipelines to Power BI and Tableau dashboards. | From the pipeline to the dashboard. |
  | `/certifications` | Certifications and Education \| Rishikesh Gundla | Databricks, Microsoft and Tableau certifications with credential links, and a PG in Data Science from IIIT Bangalore. | Every certification links to its credential page. |
  | `/contact` | Contact \| Rishikesh Gundla | Email, LinkedIn, GitHub and Tableau Public links for Rishikesh Gundla, plus the resume download. | Email is the fastest way to reach me. |

- [ ] **Step 4: STOP: hand the table to the controller. Rishi approves or edits it.** Apply the approved text.
- [ ] **Step 5:** Run `npm test`. Expected: all PASS.
- [ ] **Step 6:** Commit `feat: address table, page copy and head tags`.

### Task 4: Theme, layout shell and router

**Files:**
- Modify: `tailwind.config.js`, `src/index.css`, `index.html`
- Create: `src/App.jsx` (replace), `src/components/layout/{Layout,TopBar,Footer,PageHeader,CopyLinkButton,ScrollManager}.jsx`, `src/components/pages/NotFoundPage.jsx`, placeholder pages `HomePage, ExperiencePage, ProjectsPage, SkillsPage, CertificationsPage, ContactPage` (each renders its `PageHeader` only), `src/components/layout/layout.test.jsx`

**Interfaces:**
- Consumes: `getRoute`, `usePageMeta`, `CATEGORIES`, `profile`.
- Produces:
  - `<App />` renders `<Routes>` inside `<Layout>`: `/`, `/experience`, `/projects`, `/projects/:category`, `/projects/:category/:slug`, `/skills`, `/certifications`, `/contact`, `*`. Each route element first checks `getRoute(location.pathname)` and renders `NotFoundPage` when it is `null`. App takes no router itself (entries wrap it).
  - `PageHeader({ title, intro, crumbs?: Array<{ label, to? }> })` with the Copy link button on the right.
  - `CopyLinkButton()` copies `window.location.href`. States: idle "Copy link", success "Link copied" for 2 s, failure "Copy failed" plus the address shown in a read only input.
  - Tailwind colours: `page, panel, line, ink, body, muted, accent`, and `chip: { bg, line, ink }` with the Global Constraints values. Font family `sans: system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`. Remove the old theme vars, `darkMode`, animations and keyframes.

- [ ] **Step 1: Write the failing tests** (wrap in `MemoryRouter initialEntries`)

```jsx
// TopBar marks the current section, Projects stays active on child addresses
render at '/projects/databricks' → getByRole('link', { name: 'Projects' }) has aria-current="page"
getByRole('link', { name: 'Resume' }) has href '/Rishikesh_Gundla_Resume.pdf'
// unknown address
render <App /> at '/nope' → getByRole('heading', { name: 'Page not found' }) and a link to '/'
// copy link success
navigator.clipboard = { writeText: vi.fn().mockResolvedValue() } → click → 'Link copied'
// Review Focus 3: clipboard missing or rejecting
navigator.clipboard = undefined → click → 'Copy failed' and a textbox with value window.location.href
navigator.clipboard = { writeText: vi.fn().mockRejectedValue(new Error('denied')) } → same result
```

- [ ] **Step 2:** Run `npm test src/components/layout`. Expected: FAIL.
- [ ] **Step 3: Implement.** TopBar: name links to `/`, nav links Experience, Projects, Skills, Certifications, Contact (`NavLink`, teal when active), filled teal Resume link opening the PDF in a new tab. Phone: the links wrap into a second row under the name, no menu animation. Footer: Email, LinkedIn, GitHub, Tableau Public links and the line "Rishikesh Gundla, Senior Business Intelligence Engineer". `ScrollManager` scrolls to the top on pathname change, except when both the old and new paths start with `/projects`. `index.html`: drop the old meta, title and `scroll-smooth`, add `<!--app-head-->` in head and `<div id="root"><!--app-html--></div>`, script `src="/src/entry-client.jsx"`. Delete `src/main.jsx` and create `src/entry-client.jsx` that renders `<BrowserRouter><App /></BrowserRouter>` (hydration comes in Task 5).
- [ ] **Step 4:** Run `npm test`. Expected: all PASS.
- [ ] **Step 5:** Commit `feat: light theme, layout shell and routes`.

### Task 5: Prerendered output, redirects and preview image

**Files:**
- Create: `src/entry-server.jsx`, `src/entry-server.test.jsx`, `scripts/prerender.mjs`, `scripts/check-prerender.mjs`, `scripts/og.html`, `public/og.png`, `vercel.json`
- Modify: `src/entry-client.jsx`, `package.json`

**Interfaces:**
- Consumes: `App`, `getRoute`, `allPaths`, `headFor`.
- Produces:
  - `render(url: string): { html: string, head: string, status: 200 | 404 }` using `StaticRouter` from `react-router` and `renderToString`.
  - `npm run build` = `vite build && vite build --ssr src/entry-server.jsx --outDir dist-ssr && node scripts/prerender.mjs`.
  - `npm run check:prerender` = `node scripts/check-prerender.mjs`.

- [ ] **Step 1: Write the failing test** (`// @vitest-environment node` at the top)

```js
for (const path of allPaths()) {
  const out = render(path)
  expect(out.status).toBe(200)
  expect(out.head).toContain(`<title>${getRoute(path).title}</title>`)
}
// Review Focus 1
expect(render('/projects/sql/' + databricksSlug).status).toBe(404)
expect(render('/projects/databricks/nope').status).toBe(404)
expect(render('/projects/databricks/nope').html).toContain('Page not found')
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement `render`**, then switch `entry-client.jsx` to `hydrateRoot`.
- [ ] **Step 4: Implement `prerender.mjs`:** import `render` from `dist-ssr/entry-server.js`, read `dist/index.html`, and for every path in `allPaths()` write `dist/<path>/index.html` (`/` writes `dist/index.html`) with both placeholders replaced. Write `dist/404.html` from `render('/404')`. Delete `dist-ssr` at the end. Add `dist-ssr` to `.gitignore`.
- [ ] **Step 5: Implement `check-prerender.mjs`:** fails with a message unless every path has its file, each file contains its own `<title>` and a non empty `#root`, and `dist/404.html` exists.
- [ ] **Step 6: `vercel.json`:**

```json
{
  "trailingSlash": false,
  "redirects": [
    { "source": "/resume", "destination": "/Rishikesh_Gundla_Resume.pdf", "permanent": false },
    { "source": "/education", "destination": "/certifications#education", "permanent": false }
  ]
}
```

- [ ] **Step 7: Preview image.** `scripts/og.html` is a 1200 by 630 page in the site colours: page background, a white panel with the name, the teal role line "Senior Business Intelligence Engineer at Nutanix" and `rishikeshgundla.vercel.app`. Render it with `"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless --screenshot=public/og.png --window-size=1200,630 scripts/og.html`. Check: `public/og.png` exists and is 1200 by 630.
- [ ] **Step 8:** Run `npm test`, then `npm run build && npm run check:prerender`. Expected: tests pass, the check prints every path as OK. (If the old components still break the build, delete `GlobalBackground.jsx`, `Hero.jsx`, `About.jsx`, `Navbar.jsx`, `hooks/useTheme.jsx` now, since nothing imports them any more.)
- [ ] **Step 9:** Commit `feat: prerender every address, redirects and preview image`.

### Task 6: Home page

**Files:**
- Modify: `src/components/pages/HomePage.jsx`
- Create: `src/components/pages/HomePage.test.jsx`

**Interfaces:**
- Consumes: `profile`, `certifications` (short names and `verifyLink`).

- [ ] **Step 1: Write the failing test**

```jsx
getByRole('heading', { level: 1, name: 'Rishikesh Gundla' })
getByText('Senior Business Intelligence Engineer at Nutanix')
getByText('I build the pipeline, the data model, and the dashboard.')
getByRole('link', { name: 'View projects' }) → href '/projects'
getByRole('link', { name: 'Download resume' }) → href '/Rishikesh_Gundla_Resume.pdf'
getByRole('link', { name: 'Email me' }) → href 'mailto:gundlarishikesh@gmail.com'
getByRole('link', { name: 'LinkedIn' }) → href profile.linkedin
// five certification chips, each linking to its credential page
getAllByRole('link', { name: /Associate|Specialist|Fundamentals/ }) has length 5, hrefs equal the certifications verifyLink values
getByText('6+ years'); getByRole('link', { name: /Tableau Viz of the Day/ }) → href profile.tableauPublic
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement** per spec 5.4 and `home-style-v4.html`: CSS grid `1.15fr 1fr`, gap 16 px, `items-stretch`. Left panel is a flex column with the buttons in a `mt-auto` block. Right column is a grid with rows `1fr 1fr 1fr 1.4fr`, tiles are flex columns with `justify-center`. Two tiles on the first row (Current role, Experience), then Recognition, Core stack and Certifications full width. View projects and Download resume are filled teal, Email me and LinkedIn outlined. Below 768 px everything stacks: left panel first, tiles after. Chip labels drop "Certified" (for example "Databricks Data Engineer Associate").
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: home page`.

### Task 7: Experience page

**Files:**
- Modify: `src/components/pages/ExperiencePage.jsx`
- Create: `src/components/pages/ExperiencePage.test.jsx`

- [ ] **Step 1: Write the failing test**

```jsx
// all 11 Nutanix bullets visible, no control on Nutanix
within(nutanixPanel).getAllByRole('listitem') has length 11
within(nutanixPanel).queryByRole('button', { name: /Show all/ }) is null
// phData shows 2 of 4 and expands in place
within(phdataPanel).getAllByRole('listitem') has length 2
click 'Show all 4 points' → 4 listitems, button now reads 'Show fewer'
// ScatterPie: one panel, two role headings; Junior has 2 bullets and no control
within(scatterPanel).getByText('Data Analyst'); getByText('Junior Data Analyst')
// order newest first
company headings in order: Nutanix, phData, ScatterPie Analytics, Media.net
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement** per spec 5.5 and `experience.html` option A: one column timeline, a 2 px line on the left, a 14 px dot per job (teal ring for Nutanix, grey for the rest), panels with company, teal role, dates right aligned. The Show all control is a `button` with `aria-expanded`. Skill chips under Nutanix.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: experience timeline`.

### Task 8: Projects page

**Files:**
- Create: `src/components/pages/projects/ProjectCard.jsx`, `src/components/pages/projects/ProjectModal.jsx`, `src/components/pages/ProjectsPage.test.jsx`
- Modify: `src/components/pages/ProjectsPage.jsx`
- Delete: `src/components/Projects.jsx` (its data moved in Task 2)

**Interfaces:**
- Consumes: `projects`, `CATEGORIES`, `getRoute` (the route gives `category` and `project`).
- Produces: card click navigates to `/projects/<category>/<slug>` with `preventScrollReset`. Closing navigates to `/projects/<category>`.

- [ ] **Step 1: Write the failing tests**

```jsx
// tab from address
at '/projects/databricks' → tab 'Databricks' has aria-selected="true", 11 cards
at '/projects' → tab 'All' selected, card count equals projects.length
click tab 'SQL' → location '/projects/sql'
// popup from address
at `/projects/databricks/${slug}` → getByRole('dialog', { name: project.title }) with Problem, Approach, Impact headings
// Review Focus 4: three ways to close
press Escape → location '/projects/databricks', no dialog, grid still rendered
click 'Close' button → same
click the backdrop → same
// Review Focus 5: broken thumbnail
fireEvent.error(card img) → img gone, fallback block present
// View Project link does not open the popup
click 'View Project' inside a card → no navigation to the popup address
```

- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3: Implement** by porting the current `ProjectCard` and `ProjectModal` markup and behaviour: same tabs, card content (thumbnail `object-cover object-top`, title, two line description, tags, View Project or Coming Soon), and the popup sections. Changes: tabs are links, state comes from the address, new colours, no motion components, no hover lift, no thumbnail overlay, card border turns accent on hover. The popup is `role="dialog"` with `aria-modal`, labelled by its title, focus moves to the close button on open. Tab labels show counts only on the active tab (for example "Databricks · 11"). Page header crumbs: "Projects" then the category label.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: projects with address driven tabs and popups`.

### Task 9: Skills page

**Files:**
- Modify: `src/components/pages/SkillsPage.jsx`
- Create: `src/components/pages/SkillsPage.test.jsx`

- [ ] **Step 1: Write the failing test**

```jsx
// core stack: five tiles in order with years and use line
core tile names in order: Databricks, PySpark, SQL, Tableau, Power BI
getByText('6+ yrs'); getByText('Star schemas, Gold fact and dimension tables, and SCD Type 2 history.')
// five columns with every resume skill
getAllByRole('heading', { level: 3 }) includes the five group names
total list items under 'All skills by area' equals sum of skills.groups item counts (48)
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement** per spec 5.7 and `core-stack.html` option 3 plus `skills-v3.html`: small caps label "Core stack", five tiles in a row (name bold, years badge in chip colours on the right, use line below), then the label "All skills by area" and one panel split into five columns with plain lists, teal group headings. Below 1024 px the core tiles wrap two per row. Below 768 px the five columns stack as five lists.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: skills page`.

### Task 10: Certifications, Education and Contact pages

**Files:**
- Modify: `src/components/pages/CertificationsPage.jsx`, `src/components/pages/ContactPage.jsx`
- Create: `src/components/pages/CertificationsPage.test.jsx`, `src/components/pages/ContactPage.test.jsx`
- Delete: `src/components/Certifications.jsx`, `Education.jsx`, `Contact.jsx`, `Footer.jsx`, `Experience.jsx`, `Skills.jsx`, `src/hooks/useScrollReveal.js`

- [ ] **Step 1: Write the failing tests**

```jsx
// certifications page: five cards, each with a Verify link to its verifyLink
getAllByRole('link', { name: /Verify/ }) hrefs equal certifications.map(c => c.verifyLink)
// education section is addressable
container.querySelector('#education') is not null
getByText('Electronics and Telecommunication Engineering')
// contact page
links: Email → 'mailto:gundlarishikesh@gmail.com', LinkedIn, GitHub, Tableau Public → profile values, 'Download resume' → '/Rishikesh_Gundla_Resume.pdf'
```

- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3: Implement.** Port the current Certifications and Education markup (badge, title, issuer, Verify link, degree cards) into one page, Certifications first and Education under `<section id="education">`, in the new colours, without motion or `glass-card`. Contact: the four links as white panels with label and value, then the Download resume button.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: certifications, education and contact pages`.

### Task 11: Clean up, full verification, local review

**Files:**
- Delete: any file under `src/components/` or `src/hooks/` no longer imported, `src/assets/react.svg`, `src/assets/vite.svg`
- Modify: `src/index.css` (only Tailwind layers and base body styles remain), `README.md` (how to run, test and build)

- [ ] **Step 1:** Search the source for leftovers: `rg "framer-motion|glass-card|useTheme|GlobalBackground|scroll-smooth|animate-" src index.html`. Expected: no matches.
- [ ] **Step 2:** Run `npm run lint`, `npm test`, `npm run build`, `npm run check:prerender`. Expected: no lint errors, all tests pass, every path OK.
- [ ] **Step 3:** Serve the build: `npx serve dist -l 5180`. Open `/`, `/experience`, `/projects/databricks`, one project popup address, `/skills`, `/certifications`, `/education` (expect the redirect only on Vercel, locally a 404 is acceptable), `/contact` and `/nope`. Check each loads directly, the title in the tab matches the routes table, and nothing moves on hover except colours.
- [ ] **Step 4:** Commit `chore: remove old site code`.
- [ ] **Step 5: STOP for Rishi's device review** on laptop, OnePlus Pad 3 (landscape and portrait) and phone over the local network (`npx serve dist -l 5180` and the laptop's IP address). Collect his changes. Do not merge, push or deploy.
