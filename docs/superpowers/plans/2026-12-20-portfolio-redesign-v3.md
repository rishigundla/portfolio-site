# Portfolio Redesign v3 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply Rishi's 21 review changes to the one page portfolio on branch `redesign-portfolio`.

**Architecture:** Edit the v2 section components in place. Two small shared modules carry the new cross section rules (tool logos, project link labels) and one icons file holds the line icons. Thumbnails become committed JPEG copies made by a Windows script. Routes swap `/contact` for `/education`.

**Tech Stack:** React 19, Vite 8, Tailwind 3, react-router 7 library mode, Vitest 5 with Testing Library and jsdom, PowerShell 5.1 with .NET System.Drawing for images.

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-redesign-v3-design.md` (visual references `2026-12-20-v3-round1.html` to `round3.html` beside it; later rounds win).

## Global Constraints

- Prose in data, copy and comments: no em dash, en dash, hyphen between words, or semicolon. No contractions. `+`, `&`, `2x`, `↗` are allowed. `findCopyViolations` in `src/site/copyRules.js` must pass on all prose data.
- Never change project, experience bullet, skill item or certification title text. New fields only where a task names them.
- Logos are served from `public/logos/*.svg` (already downloaded: databricks, spark, tableau, power-bi, figma, linkedin, github, gmail). No logo URL from another host at run time. SQL uses a database line icon.
- Container width `max-w-[1240px]` everywhere (was 1140). Use the `container` export from `src/components/ui.js`.
- Colors: ink `#0e1726`, body `#43506a`, muted `#7c879c`, line `#e3e8ef`, accent `#0f766e`, accentDark `#0e5a54`, tint `#f1f7f6`, band `#f6f8fb`. Use the existing Tailwind tokens (`text-ink`, `bg-tint`, `border-line` and so on).
- Motion only under `motion-safe:`. Reduced motion means no lift and no scale.
- Commit after every task with the trailer `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never merge, push or deploy.
- Test command for the whole suite: `npm test`. Lint: `npm run lint`.

## Review Focus

1. A 375 px wide phone: hero icon row wraps, badges sit in a 2 by 2 grid, project tabs scroll sideways inside their row, chart rows stack, and the page never scrolls sideways. Pinned by the browser check in Task 9.
2. Old shared links: `/contact` redirects to `/` on Vercel and is the not found page in the client only if typed without Vercel. `/certifications#education` still lands on Education. Pinned by tests in Task 3.
3. Keyboard users: focusing a project card shows the grey tint, the link button has a visible focus ring, and every icon only link has an accessible name. Pinned by tests in Tasks 4 and 6.
4. A thumbnail that fails to load still shows the fallback tile, and the popup still shows the full original image. Pinned by tests in Task 6.
5. Decorative logos next to visible text have `alt=""` so screen readers do not read names twice. Pinned by tests in Tasks 4 and 6.

---

### Task 1: Logos, link labels, icons and sharp thumbnails

**Files:**
- Create: `src/site/logos.js`, `src/site/logos.test.js`
- Create: `src/site/projectLink.js`, `src/site/projectLink.test.js`
- Create: `src/components/icons.jsx`
- Create: `scripts/thumb-manifest.mjs`, `scripts/make-thumbs.ps1`
- Create: `public/projects/thumbs/<slug>.jpg` (26 files, generated)
- Commit: `public/logos/*.svg`, `.gitignore` (already has `scripts/thumb-sources/`)

**Interfaces:**
- Produces: `logoFor(name: string): string | null` (path under `/logos/`, null for unknown names and for SQL).
- Produces: `LOGO = { databricks, spark, tableau, powerBi, figma, linkedin, github, gmail }` path strings.
- Produces: `thumbFor(project): string` returning `/projects/thumbs/${project.slug}.jpg`.
- Produces: `linkKind(url?: string): 'github' | 'dashboard' | 'external' | 'none'` and `LINK_LABEL = { github: 'GitHub', dashboard: 'Live dashboard', external: 'View project' }`.
- Produces in `icons.jsx` (each `({ className }) => <svg ...>` with `aria-hidden="true"`, stroke `currentColor`): `FolderIcon, DownloadIcon, EyeIcon, ChartIcon, ExternalIcon, DatabaseIcon, ShieldIcon, GearIcon, SparkleIcon, CapIcon`.

- [ ] **Step 1: Write the failing tests**

```js
// src/site/logos.test.js
import fs from 'node:fs'
import { expect, test } from 'vitest'
import { logoFor, LOGO, thumbFor } from './logos'
import { projects } from '../data/projects'

test('maps every tool name used in project tags', () => {
  expect(logoFor('Databricks')).toBe('/logos/databricks.svg')
  expect(logoFor('PySpark')).toBe('/logos/spark.svg')
  expect(logoFor('Power BI')).toBe('/logos/power-bi.svg')
  expect(logoFor('Tableau')).toBe('/logos/tableau.svg')
  expect(logoFor('Figma')).toBe('/logos/figma.svg')
  expect(logoFor('SQL')).toBeNull()
  expect(logoFor('Alteryx')).toBeNull()
})
test('every logo file exists', () => {
  for (const p of Object.values(LOGO)) expect(fs.existsSync(`public${p}`)).toBe(true)
})
test('every project has a committed thumbnail', () => {
  for (const p of projects) expect(fs.existsSync(`public${thumbFor(p)}`), p.slug).toBe(true)
})
```

```js
// src/site/projectLink.test.js
import { expect, test } from 'vitest'
import { linkKind, LINK_LABEL } from './projectLink'

test('names the destination from the host', () => {
  expect(linkKind('https://github.com/rishigundla/x')).toBe('github')
  expect(linkKind('https://app.powerbi.com/view?r=1')).toBe('dashboard')
  expect(linkKind('https://public.tableau.com/app/profile/x')).toBe('dashboard')
  expect(linkKind('https://example.com/a')).toBe('external')
  expect(linkKind(undefined)).toBe('none')
  expect(linkKind('not a url')).toBe('none')
  expect(LINK_LABEL).toEqual({ github: 'GitHub', dashboard: 'Live dashboard', external: 'View project' })
})
```

- [ ] **Step 2: Run them to see them fail**

Run: `npx vitest run src/site/logos.test.js src/site/projectLink.test.js`
Expected: FAIL, modules not found.

- [ ] **Step 3: Implement `logos.js`, `projectLink.js` and `icons.jsx`**

`linkKind` uses `new URL(url).host` inside try/catch. `icons.jsx` draws simple 24 px line icons in the mockup style.

- [ ] **Step 4: Write the thumbnail scripts and generate the copies**

`scripts/thumb-manifest.mjs` imports `src/data/projects.js` and writes `scripts/thumb-sources/manifest.txt`, one line per project: `<slug>\t<absolute source path>`. The source is `public<thumbnail>` for local thumbnails, and `scripts/thumb-sources/<slug>.png` for GitHub ones (already downloaded). It exits with an error naming any missing source.

`scripts/make-thumbs.ps1` reads the manifest and, for each line, loads the image with `System.Drawing`, resizes to width `min(800, source width)` keeping the ratio, with `InterpolationMode HighQualityBicubic`, `SmoothingMode HighQuality`, `PixelOffsetMode HighQuality`, `CompositingQuality HighQuality`, on a white background (for transparent PNGs), and saves `public/projects/thumbs/<slug>.jpg` as JPEG quality 88. Comment at the top: how to rerun.

Run: `node scripts/thumb-manifest.mjs && powershell -NoProfile -ExecutionPolicy Bypass -File scripts/make-thumbs.ps1`
Expected: 26 lines written, 26 JPEG files, each under 250 KB.

- [ ] **Step 5: Run the tests to see them pass**

Run: `npx vitest run src/site/logos.test.js src/site/projectLink.test.js`
Expected: PASS.

- [ ] **Step 6: Commit**

```bash
git add src/site/logos.js src/site/logos.test.js src/site/projectLink.js src/site/projectLink.test.js src/components/icons.jsx scripts/thumb-manifest.mjs scripts/make-thumbs.ps1 public/logos public/projects/thumbs .gitignore
git commit -m "feat: official logos, project link labels, line icons and sharp thumbnails"
```

### Task 2: Data and copy

**Files:**
- Modify: `src/data/profile.js`, `src/data/experience.js`, `src/data/certifications.js`, `src/data/sectionCopy.js`
- Test: `src/data/data.test.js`, `src/components/sections/ExperienceSection.test.jsx`

**Interfaces:**
- Produces in `profile`: `headline: { lead: 'Data Engineering and Analytics, ', accent: 'built end to end from raw data to trusted insights' }` (`profile.lead` becomes the joined sentence). `badges` (4, each `{ title, sub, logo }`, order: Tableau Viz of the Day / Featured author / tableau, Tableau Certified / Desktop Specialist / tableau, Power BI Certified / Data Analyst Associate / powerBi, 2x Databricks Certified / Data Engineer & Data Analyst / databricks). `facts` labels: Current role, Experience, Engineering stack (value `Databricks & SQL & PySpark`), BI stack (value `Power BI & Tableau`). `socials: [{ label, href, logo }]` in order Email (`mailto:`), LinkedIn, GitHub, Tableau Public.
- Produces in each certification: `issuerLabel`, `shortName`, `brand` (`'databricks' | 'tableau' | 'power-bi' | 'azure'`), `featured` (true for the two Databricks ones). Databricks `badgeImage` becomes `LOGO.databricks`.
- Produces: `sectionCopy.education = { kicker: 'Education', title: 'Where I studied' }`. `sectionCopy.contact` is removed.
- Produces: `skills` on every job in `experience`.

- [ ] **Step 1: Write the failing tests**

In `data.test.js` add:

```js
test('hero copy matches the approved picks', () => {
  expect(profile.headline.lead + profile.headline.accent).toBe('Data Engineering and Analytics, built end to end from raw data to trusted insights')
  expect(profile.badges.map((b) => b.title)).toEqual(['Tableau Viz of the Day', 'Tableau Certified', 'Power BI Certified', '2x Databricks Certified'])
  expect(profile.badges[3].sub).toBe('Data Engineer & Data Analyst')
  expect(profile.facts.map((f) => [f.label, f.value])).toEqual([
    ['Current role', 'Senior BI Engineer'], ['Experience', '6+ years'],
    ['Engineering stack', 'Databricks & SQL & PySpark'], ['BI stack', 'Power BI & Tableau'],
  ])
  expect(profile.socials.map((s) => s.label)).toEqual(['Email', 'LinkedIn', 'GitHub', 'Tableau Public'])
})
test('every certification splits into a label and a short name that rebuild the title', () => {
  for (const c of certifications) {
    expect(c.title.endsWith(c.shortName)).toBe(true)
    expect(['databricks', 'tableau', 'power-bi', 'azure']).toContain(c.brand)
  }
  expect(certifications.filter((c) => c.featured).map((c) => c.shortName)).toEqual(['Data Engineer Associate', 'Data Analyst Associate'])
})
test('every job lists its skills', () => {
  expect(experience.map((j) => j.skills)).toEqual([
    ['Databricks', 'PySpark', 'SQL', 'Unity Catalog', 'Power BI', 'Tableau', 'Genie Agents'],
    ['Tableau', 'Tableau Prep', 'Power BI', 'DAX', 'Power Query', 'SQL'],
    ['Tableau', 'Tableau Prep', 'Alteryx', 'SQL'],
    ['SQL', 'A/B Testing', 'KPI Reporting', 'Ad Monetization'],
  ])
})
```

Also feed `profile.headline.*`, badge titles and subs, fact labels and certification `issuerLabel` and `shortName` into the prose list checked by `findCopyViolations`. In `ExperienceSection.test.jsx` add a test that every job article contains a list item for each of its skills.

- [ ] **Step 2: Run to see them fail**

Run: `npx vitest run src/data src/components/sections/ExperienceSection.test.jsx`
Expected: FAIL on the new tests.

- [ ] **Step 3: Update the four data files**

Use the values above. Certifications: Databricks Certified / Data Engineer Associate, Databricks Certified / Data Analyst Associate, Tableau / Desktop Specialist, Microsoft Certified / Power BI Data Analyst Associate, Microsoft Certified / Azure Data Fundamentals. Drop the now unused `color` fields. `ExperienceSection.jsx` already renders `job.skills`, so no component change.

- [ ] **Step 4: Run to see them pass, then the whole suite**

Run: `npx vitest run src/data src/components/sections/ExperienceSection.test.jsx` then `npm test`
Expected: the new tests pass. Hero and Contact tests that read the old copy may fail. Fix them in Tasks 3 and 4, and record which ones in the ledger.

- [ ] **Step 5: Commit**

`git commit -m "feat: v3 data: headline, four badges, fact labels, socials, job skills, certification labels"`

### Task 3: Remove Contact and Copy link, add the Education section and address

**Files:**
- Delete: `src/components/sections/ContactSection.jsx`, `ContactSection.test.jsx`, `src/components/layout/CopyLinkButton.jsx`
- Create: `src/components/sections/EducationSection.jsx`, `EducationSection.test.jsx`
- Modify: `src/components/OnePage.jsx`, `src/components/layout/SectionHeader.jsx` (drop the `path` prop and button), every section's `SectionHeader` call, `CertificationsSection.jsx` (remove the Education block), `src/site/sections.js`, `src/site/routes.js`, `vercel.json`
- Test: `src/site/routes.test.js`, `src/components/OnePage.test.jsx`, `src/components/layout/useActiveSection.test.jsx`, `src/components/layout/layout.test.jsx`, `src/entry-server.test.jsx`

**Interfaces:**
- Produces: `SECTIONS` ids in order `experience, projects, skills, certifications, education`.
- Produces: route `/education` with `kind: 'education'`, title `Education | Rishikesh Gundla`, description from spec section 7.4. `/certifications` title `Certifications | Rishikesh Gundla`, description from spec section 7.5. `/contact` removed.
- Consumes: `sectionCopy.education`, `education` data, `CapIcon`.

- [ ] **Step 1: Write the failing tests**

```js
// routes.test.js
test('swaps contact for education', () => {
  expect(getRoute('/contact')).toBeNull()
  expect(getRoute('/education')).toMatchObject({ kind: 'education', title: 'Education | Rishikesh Gundla' })
  expect(getRoute('/certifications').title).toBe('Certifications | Rishikesh Gundla')
  expect(allPaths()).toContain('/education')
  expect(allPaths()).not.toContain('/contact')
})
```

- `OnePage.test.jsx`: section ids list becomes the five above, no `contact` and no `Copy link` button anywhere (`queryAllByRole('button', { name: /Copy link/ })` is empty). `/education` lands on `education`. `/certifications#education` still lands on `education`.
- `layout.test.jsx`: the top bar shows the five links in order and no Resume link.
- `useActiveSection.test.jsx`: `IDS` ends with `education`, and the bottom of the page highlights `education`.
- `entry-server.test.jsx`: expects `id="education"` and not `id="contact"`.
- `EducationSection.test.jsx`: heading "Where I studied", both institutions, each degree, field and period, and the full name "International Institute of Information Technology Bangalore" shown once (the Atharva full name equals its short name, so it is not repeated).
- `vercel.json` check inside `routes.test.js`: read the file, expect a redirect from `/contact` to `/` and none with source `/education`.

- [ ] **Step 2: Run to see them fail**

Run: `npm test`
Expected: the new tests fail.

- [ ] **Step 3: Implement**

`EducationSection` matches the round 1 Education design: white section, `SectionHeader` with kicker and title, two cards (`card` look, `CapIcon` in a tint tile, institution bold, degree in accent bold, field, muted full name when it differs, period in a small pill). `TopBar` loses the Resume link. `sections.js` maps `education` and drops `contact`.

- [ ] **Step 4: Run to see them pass**

Run: `npm test`
Expected: all pass except any Hero copy tests left for Task 4.

- [ ] **Step 5: Commit**

`git commit -m "feat: Education section and address, remove Contact, Copy link and the top bar Resume button"`

### Task 4: Hero and the wider container

**Files:**
- Modify: `src/components/ui.js` (add `container = 'mx-auto max-w-[1240px] px-5 sm:px-8'`, add `pillPrimary`, `pillSoft`, `iconLink`), `src/components/sections/Hero.jsx`, every component that used `max-w-[1140px]`
- Test: `src/components/sections/Hero.test.jsx`

**Interfaces:**
- Consumes: `profile.headline`, `profile.badges`, `profile.facts`, `profile.socials`, `FolderIcon`, `DownloadIcon`.

- [ ] **Step 1: Rewrite the Hero tests**

```js
test('shows the approved headline with the teal part', () => {
  renderHero()
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Data Engineering and Analytics, built end to end from raw data to trusted insights')
  expect(screen.getByText('built end to end from raw data to trusted insights')).toHaveClass('text-accent')
})
test('offers the two pill buttons', () => {
  renderHero()
  expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/projects')
  expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
})
test('offers four logo links with names', () => {
  renderHero()
  for (const s of profile.socials) {
    const link = screen.getByRole('link', { name: s.label })
    expect(link).toHaveAttribute('href', s.href)
    expect(link).toHaveAttribute('title', s.label)
    expect(link.querySelector('img')).toHaveAttribute('alt', '')
  }
})
test('shows four badges with logos and the four facts', () => {
  renderHero()
  for (const b of profile.badges) expect(screen.getAllByText(b.title).length).toBeGreaterThan(0)
  expect(screen.getByText('Databricks & SQL & PySpark')).toHaveClass('whitespace-nowrap')
  for (const f of profile.facts) expect(screen.getByText(f.label)).toBeInTheDocument()
})
test('no section uses the old container width', () => {
  // read every .jsx under src/components with node:fs and expect none to contain 'max-w-[1140px]'
})
```

- [ ] **Step 2: Run to see them fail**

Run: `npx vitest run src/components/sections/Hero.test.jsx`
Expected: FAIL.

- [ ] **Step 3: Implement**

Buttons as spec 3.2.2. After them a `w-px self-stretch bg-line` divider (hidden below 640 px), then the four 40 px icon links. Badges: absolute at `sm:` and up at the four positions from spec 3.2.4, `grid grid-cols-2 gap-3` under the photo below 640 px. Fact values `whitespace-nowrap`. Replace every `max-w-[1140px]` with the `container` export.

- [ ] **Step 4: Run to see them pass, then the suite**

Run: `npm test`
Expected: all pass.

- [ ] **Step 5: Commit**

`git commit -m "feat: hero with pill buttons, logo links, four badges, new fact labels, wider container"`

### Task 5: Shared project link button and the popup

**Files:**
- Create: `src/components/sections/projects/ProjectLinkButton.jsx`
- Modify: `src/components/sections/projects/ProjectModal.jsx`
- Test: `src/components/sections/ProjectsSection.test.jsx`

**Interfaces:**
- Produces: `ProjectLinkButton({ url, className? })`. Renders by `linkKind(url)`: github shows `<img src={LOGO.github} alt="">` and "GitHub ↗", dashboard shows `ChartIcon` and "Live dashboard ↗", external shows `ExternalIcon` and "View project ↗", none renders a muted `<span>` "Coming soon". Link classes: full width, `border border-line rounded-[10px] py-2.5 text-[13px] font-bold text-ink`, hover `bg-tint border-accent text-accentDark`, `focus-visible:ring-2 focus-visible:ring-accent`. Never a dark hover background. Stops click propagation.

- [ ] **Step 1: Write the failing tests**

- A GitHub project's popup has a link named `GitHub ↗` to its `projectLink`, and a Power BI project's popup has `Live dashboard ↗`. There is no "View Project" text anywhere in the popup.
- Render `ProjectLinkButton` with no url: no link, the text "Coming soon".
- The link's class list contains `hover:bg-tint` and no `hover:bg-ink`.

- [ ] **Step 2: Run to see them fail**

Run: `npx vitest run src/components/sections/ProjectsSection.test.jsx`

- [ ] **Step 3: Implement and use it in the popup**

The popup keeps its tags as plain chips after the button and its full size original `project.thumbnail` image if it shows one.

- [ ] **Step 4: Run to see them pass**, then `npm test`.

- [ ] **Step 5: Commit**

`git commit -m "feat: link button that names its destination, shared by card and popup"`

### Task 6: Project tabs and cards

**Files:**
- Modify: `src/components/sections/ProjectsSection.jsx`, `src/components/sections/projects/ProjectCard.jsx`
- Test: `src/components/sections/ProjectsSection.test.jsx`

**Interfaces:**
- Consumes: `logoFor`, `thumbFor`, `ProjectLinkButton`, `DatabaseIcon`, `EyeIcon`.

- [ ] **Step 1: Write the failing tests**

- Each tab shows its count: tab named `/All/` contains `26` (use `projects.length`), Databricks `11`, SQL `1`, Power BI `8`, Tableau `6` (computed from data, not literals).
- The tab row has class `overflow-x-auto` and the tabs never wrap (`whitespace-nowrap`).
- A card's image `src` is `thumbFor(project)`. The fallback tile still appears when the image errors (existing test kept).
- A card shows its tags right after the title: in DOM order the h3 comes before the tag list, and the tag list comes before the description paragraph. Each tag with a logo has an `<img alt="">`, SQL has an svg.
- The card shows "View details" text inside the thumbnail overlay, and the article has `group` plus the overlay has `group-hover:opacity-100` and `group-focus-within:opacity-100`.

- [ ] **Step 2: Run to see them fail.**

- [ ] **Step 3: Implement**

Tabs as spec 3.4.1 (underline, logo, count pill, active underline accent). Card as spec 3.4.2 and 3.4.5: 16:9 thumbnail with `motion-safe:group-hover:scale-[1.03]`, overlay `bg-[rgba(14,23,38,.55)]` with a white pill containing `EyeIcon` and "View details", title, tag chips, 2 line description, `ProjectLinkButton` at the bottom.

- [ ] **Step 4: Run to see them pass**, then `npm test`.

- [ ] **Step 5: Commit**

`git commit -m "feat: underline project tabs with logos and counts, cards with tags under the title and hover tint"`

### Task 7: Skills section

**Files:**
- Modify: `src/components/sections/SkillsSection.jsx`
- Test: `src/components/sections/SkillsSection.test.jsx`

**Interfaces:**
- Consumes: `skills.core`, `skills.groups`, `logoFor`, `DatabaseIcon, ShieldIcon, GearIcon, ChartIcon, SparkleIcon`.

- [ ] **Step 1: Write the failing tests**

- The "Core stack" region has 5 rows in data order. Each shows the tool name, its years as `N+ years` (from `tool.years`, for example `6+ yrs` becomes `6+ years`), and its use line.
- Each bar's inline width is `${(years / 6) * 78}%` rounded to one decimal, so SQL is `78%` and Databricks `26%`.
- The "All skills by area" region has 5 rows, each with the group name, `N skills`, and every item. Items equal to a core tool name have class `bg-accent`, others do not.

- [ ] **Step 2: Run to see them fail.**

- [ ] **Step 3: Implement** the chart card and the rows from spec 3.5. Years number parsed with `parseInt(tool.years)`. Rows stack below 768 px.

- [ ] **Step 4: Run to see them pass**, then `npm test`.

- [ ] **Step 5: Commit**

`git commit -m "feat: core stack years chart and all skills rows"`

### Task 8: Certifications section

**Files:**
- Modify: `src/components/sections/CertificationsSection.jsx`
- Test: `src/components/sections/CertificationsSection.test.jsx`

- [ ] **Step 1: Write the failing tests**

- Two featured cards and three small cards. Each card is a link to its `verifyLink` whose accessible name contains the full `title`.
- Each card shows `issuerLabel` and `shortName`, and its badge `<img>` uses `badgeImage` with `alt` equal to `${title} badge`.
- Featured cards say "Verify credential ↗", small cards "Verify ↗".
- No element with `data-testid="cert-mark"` remains.
- Each card's circle element has the brand class for its `brand` (`data-brand` attribute equal to `brand`).

- [ ] **Step 2: Run to see them fail.**

- [ ] **Step 3: Implement** spec 3.6: brand tints databricks `rgba(255,54,33,.06)` tile `#fff3f1`, tableau `rgba(233,118,39,.09)` tile `#fdf3ec`, power-bi `rgba(242,200,17,.14)` tile `#fdf9e6`, azure `rgba(0,120,212,.09)` tile `#eef5fc`. Circle 150 px (110 px on small cards) at the top right, clipped by the card. Short names clamp to 2 lines.

- [ ] **Step 4: Run to see them pass**, then `npm test`.

- [ ] **Step 5: Commit**

`git commit -m "feat: featured certification cards with badges and brand circles"`

### Task 9: Verify the whole site

**Files:**
- Modify: `README.md` (thumbnail script, logos folder, Education address)

- [ ] **Step 1: Lint, test, build and check the prerender**

Run: `npm run lint && npm test && npm run build && node scripts/check-prerender.mjs`
Expected: lint clean, all tests pass, "all pages OK" with `/education` listed and no `/contact`.

- [ ] **Step 2: Browser check at 1440 px and 375 px**

Serve `dist` on port 5180 (restart the existing serve process). With Playwright, at 1440 px and at 375 px:
1. `document.documentElement.scrollWidth <= innerWidth` (no sideways scroll).
2. Every `<img>` is loaded (`naturalWidth > 0`).
3. `/education` lands with the section top at 84 px (124 px on the phone).
4. Hovering a project card shows the overlay (opacity 1), and hovering its link button keeps the text color `rgb(14, 90, 84)`.
5. Screenshots of each section for the final report.
Expected: all true.

- [ ] **Step 3: Update the README and commit**

`git commit -m "docs: README for logos, thumbnails and the Education address"`
