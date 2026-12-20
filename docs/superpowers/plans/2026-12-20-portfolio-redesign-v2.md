# Portfolio Redesign v2 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Turn the v1 multi page build into one scrolling page in the direction B look, with a hero, gentle motion and every v1 address still working.

**Architecture:** `App` keeps resolving the address with `getRoute`. Every valid address renders one `OnePage` component made of six sections. The address only decides the scroll target on first load, the initial project tab and the popup. Top bar links scroll in page and replace the address. A small reveal hook adds motion after hydration, and only when the visitor allows motion. Data, routes, prerendering and most behaviour tests carry over.

**Tech Stack:** React 19, Vite 8, Tailwind 3, react-router 7, Vitest 5, Testing Library, `@fontsource/plus-jakarta-sans` 5.

**Spec:** `docs/superpowers/specs/2026-12-20-portfolio-redesign-v2-design.md` (read it, it revises `2026-12-20-portfolio-redesign-design.md`). Visual reference: `docs/superpowers/specs/2026-12-20-direction-b-prototype.html` (open in a browser).

## Global Constraints

- Copy rules from v1 hold: no `—`, `–`, `;`, no hyphen between words, no contractions in prose. The copy test in `src/data/data.test.js` must cover every new prose string.
- Colours: ink `#0e1726`, body `#43506a`, muted `#7c879c`, line `#e3e8ef`, accent `#0f766e`, accent dark `#0e5a54`, hero tint `#f1f7f6`, band `#f6f8fb`. Card shadow `0 1px 2px rgba(14,23,38,.06), 0 8px 24px rgba(14,23,38,.06)`, hover shadow `0 2px 4px rgba(14,23,38,.06), 0 18px 40px rgba(14,23,38,.1)`. Card radius 20 px, button radius 12 px.
- Font: Plus Jakarta Sans 400, 500, 600, 700, 800, self hosted through `@fontsource/plus-jakarta-sans`.
- Motion only inside `@media (prefers-reduced-motion: no-preference)` or Tailwind `motion-safe:`. Reveal hides nothing until the hook has added `motion-ready` to `<html>`. No animated background, parallax or looping animation.
- Section ids: `experience`, `projects`, `skills`, `certifications` (with `education` inside it), `contact`. Sections have `scroll-margin-top: 84px`.
- Light only. Nothing is merged, pushed or deployed. Work stays on `redesign-portfolio`.
- Approval gate: Task 2 stops for Rishi's approval of the new copy. A subagent never approves for him.

## Review Focus

1. Opening a section address directly (`/skills`, `/projects/sql`, `/certifications#education`): expect the page to land on that section below the sticky bar, not at the top and not hidden under the bar. Test in Task 3.
2. The page before JavaScript runs, or with JavaScript off: expect every section fully visible (no element stuck at opacity 0). Test in Task 1.
3. A visitor whose system asks for reduced motion: expect no reveal, no lift, instant scrolling. Test in Task 1 and Task 3.
4. Choosing the SQL tab, then clicking Skills in the top bar, then scrolling back up: expect the SQL tab still selected. Test in Task 6.
5. Clicking a top bar link from the not found page: expect the one page to open at that section. Test in Task 3.

---

## File Structure

| Path | Change |
| --- | --- |
| `src/site/useReveal.js` | New. Reveal hook |
| `src/site/sections.js` | New. `SECTIONS` list and `sectionFor(route)` |
| `src/site/scroll.js` | New. `scrollToSection(id, smooth)` |
| `src/data/profile.js` | Add `heroLead`, `badges`, `facts` |
| `src/data/sectionCopy.js` | New. Kickers, headings and intros |
| `src/components/OnePage.jsx` | New. Composes the sections, first load scroll, reveal |
| `src/components/sections/{Hero,ExperienceSection,ProjectsSection,SkillsSection,CertificationsSection,ContactSection}.jsx` | New, built from the v1 page files |
| `src/components/layout/SectionHeader.jsx` | New, replaces `PageHeader.jsx` |
| `src/components/layout/TopBar.jsx`, `CopyLinkButton.jsx`, `Footer.jsx`, `Layout.jsx` | Modify |
| `src/components/layout/useActiveSection.js` | New |
| `src/App.jsx` | Modify |
| Removed | `src/components/pages/{HomePage,ExperiencePage,ProjectsPage,SkillsPage,CertificationsPage,ContactPage}.jsx`, `PageHeader.jsx`, `ScrollManager.jsx` and their tests once the section tests replace them. `NotFoundPage.jsx` and `projects/ProjectCard.jsx`, `projects/ProjectModal.jsx` stay (move `projects/` under `sections/`) |

---

### Task 1: Look foundation and reveal hook

**Files:**
- Modify: `package.json`, `tailwind.config.js`, `src/index.css`, `src/components/ui.js`, `src/entry-client.jsx`
- Create: `src/site/useReveal.js`, `src/site/useReveal.test.jsx`

**Interfaces:**
- Produces: `useReveal(): void` (call once in `OnePage`). Tailwind colours `ink, body, muted, line, accent, accentDark, tint, band` and `shadow-card`, `shadow-cardHover`, `rounded-card` (20 px), `rounded-btn` (12 px). `ui.js` exports `card`, `buttonPrimary`, `buttonSecondary`, `kicker`, `chip`. Elements opt in with the attribute `data-reveal`.

- [ ] **Step 1: Write the failing tests**

```jsx
// with matchMedia('(prefers-reduced-motion: reduce)').matches === false and an IntersectionObserver stub
render(<Probe />)   // Probe calls useReveal() and renders <div data-reveal>a</div><div data-reveal>b</div>
expect(document.documentElement).toHaveClass('motion-ready')
// elements inside the viewport on mount are visible at once (stub getBoundingClientRect top 100, innerHeight 800)
expect(first).toHaveClass('is-visible')
// elements below the fold become visible when the observer reports them
stub.trigger(second, true) → second has class 'is-visible'
// Review Focus 3: reduced motion
matchMedia reduce true → no 'motion-ready' class, every [data-reveal] has 'is-visible'
// Review Focus 2: without the hook nothing is hidden
render plain <div data-reveal>x</div> without the hook → getComputedStyle is irrelevant in jsdom, so assert document.documentElement lacks 'motion-ready'
```

- [ ] **Step 2:** Run `npm test src/site/useReveal.test.jsx`. Expected: FAIL (module missing).
- [ ] **Step 3: Implement.** `useReveal` in a `useEffect`: return early (marking all `[data-reveal]` as `is-visible`) when reduced motion is requested or `IntersectionObserver` is missing. Otherwise mark elements whose rect top is below `innerHeight` as `is-visible`, observe the rest (threshold 0.12, unobserve after the first hit), then add `motion-ready` to `document.documentElement`. Cleanup disconnects and removes the class. CSS in `index.css`:

```css
@media (prefers-reduced-motion: no-preference) {
  html { scroll-behavior: smooth; }
  [data-reveal] { transition: opacity .6s ease, transform .6s ease; }
  .motion-ready [data-reveal]:not(.is-visible) { opacity: 0; transform: translateY(16px); }
}
section[id], [id="education"] { scroll-margin-top: 84px; }
```

  `npm install @fontsource/plus-jakarta-sans@^5.3.1` and import weights 400, 500, 600, 700, 800 in `entry-client.jsx`. Tailwind `fontFamily.sans` starts with `"Plus Jakarta Sans"`. Replace the v1 colour tokens with the Global Constraints values (keep `chip` tokens: bg `#f1f7f6`, line `#d6ebe7`, ink `#0f766e`).
- [ ] **Step 4:** Run `npm test`. Expected: the new tests pass. Old page tests may fail on class names only if they assert classes (they do not), so all pass.
- [ ] **Step 5:** Commit `feat: direction B tokens, font and reveal hook`.

### Task 2: New copy (approval gate)

**Files:**
- Modify: `src/data/profile.js`, `src/data/data.test.js`
- Create: `src/data/sectionCopy.js`

**Interfaces:**
- Produces: `profile.heroLead: string`, `profile.badges: Array<{ title, sub }>`, `profile.facts: Array<{ label, value }>`, `sectionCopy = { experience: { kicker, title, intro }, projects: { kicker, title }, skills: { kicker, title }, certifications: { kicker, title, intro }, education: { title }, contact: { title } }`.

- [ ] **Step 1: Write the failing test:** extend `allProse()` with `profile.heroLead`, each badge `title` and `sub`, each fact `label` and `value`, and every string in `sectionCopy`. Add `expect(profile.facts).toHaveLength(4)` and `expect(profile.badges).toHaveLength(2)`.
- [ ] **Step 2:** Run `npm test src/data`. Expected: FAIL.
- [ ] **Step 3: Implement with this draft copy:**

  | Item | Draft |
  | --- | --- |
  | Hero lead (recommended) | Six years across SaaS, analytics consulting, and ad tech, blending Data Engineering, Business Intelligence, and AI driven automation to help organizations make smarter, faster, and more trusted decisions. |
  | Hero lead (alternative) | `profile.summary[0]` word for word |
  | Badge 1 | 2x Databricks Certified / Data Engineer · Data Analyst |
  | Badge 2 | Tableau Viz of the Day / Featured author |
  | Facts | Current role: Senior BI Engineer. Experience: 6+ years. Core stack: Databricks · SQL · PySpark. BI tools: Power BI · Tableau |
  | Experience | Experience / Where I have worked / intro = `profile.summary[2]` |
  | Projects | Projects / Things I have built / intro from the routes table for the active tab |
  | Skills | Skills / From the pipeline to the dashboard / no intro |
  | Certifications | Certifications / Verified credentials / Every certification links to its credential page. |
  | Education | Education |
  | Contact | Get in touch |

- [ ] **Step 4: STOP: hand the table to the controller. Rishi picks the hero lead and approves or edits the rest.** Apply exactly the approved text.
- [ ] **Step 5:** Run `npm test`. Expected: PASS.
- [ ] **Step 6:** Commit `feat: hero and section copy`.

### Task 3: One page shell, section navigation and scrolling

**Files:**
- Create: `src/site/sections.js`, `src/site/scroll.js`, `src/components/OnePage.jsx`, `src/components/layout/SectionHeader.jsx`, `src/components/layout/useActiveSection.js`, `src/components/OnePage.test.jsx`
- Modify: `src/App.jsx`, `src/components/layout/TopBar.jsx`, `src/components/layout/CopyLinkButton.jsx`, `src/components/layout/layout.test.jsx`, `src/entry-server.test.jsx`
- Delete: `src/components/layout/PageHeader.jsx`, `ScrollManager.jsx`, `ScrollManager.test.jsx`

**Interfaces:**
- Consumes: `getRoute`, `useReveal`, `sectionCopy`.
- Produces:
  - `SECTIONS = [{ id: 'experience', label: 'Experience', path: '/experience' }, { id: 'projects', label: 'Projects', path: '/projects' }, { id: 'skills', label: 'Skills', path: '/skills' }, { id: 'certifications', label: 'Certifications', path: '/certifications' }, { id: 'contact', label: 'Contact', path: '/contact' }]`.
  - `sectionFor(route): string | null` maps kind `experience, projects, project, skills, certifications, contact` to its id and `home` to `null`.
  - `scrollToSection(id: string, smooth: boolean): boolean` calls `element.scrollIntoView({ behavior: smooth && motionAllowed ? 'smooth' : 'auto', block: 'start' })` and returns whether the element exists.
  - `OnePage({ route })` renders, in order, `Hero`, `ExperienceSection`, `ProjectsSection route`, `SkillsSection`, `CertificationsSection`, `ContactSection`. In Task 3 each section is a stub `<section id>` holding its `SectionHeader` so the shell is testable. On first mount it scrolls to `location.hash` if present, else to `sectionFor(route)` (no smooth), and calls `useReveal()`.
  - `SectionHeader({ id, kicker, title, intro, path })` renders kicker, `h2`, intro and `<CopyLinkButton path={path} />`.
  - `CopyLinkButton({ path })` copies `window.location.origin + path` (falls back to `location.href` when `path` is missing), same success and failure states as v1.
  - `useActiveSection(): string | null` reports the section id most in view (IntersectionObserver), `null` above Experience.
  - `TopBar({ active })`: links are `<a href={path}>`. Click: if `scrollToSection(id, true)` succeeds, `preventDefault` and `navigate(path, { replace: true, preventScrollReset: true })`. Otherwise let the router navigate to `path` normally (not found page case). `aria-current="location"` on the link whose id equals `active`.
  - `App`: `route ? <OnePage route={route} /> : <NotFoundPage />` inside `Layout`, `usePageMeta(route)` unchanged. `Layout` passes `useActiveSection()` to `TopBar`.

- [ ] **Step 1: Write the failing tests**

```jsx
// OnePage.test.jsx (MemoryRouter + App), Element.prototype.scrollIntoView = vi.fn()
at '/skills' → all five section ids exist in the document, scrollIntoView called once on #skills with { behavior: 'auto', block: 'start' }
at '/' → scrollIntoView not called
at '/certifications#education' → scrollIntoView called on #education
// top bar click scrolls and replaces the address
at '/' click link 'Skills' → scrollIntoView called on #skills with behavior 'smooth', path() === '/skills', and the probe's useNavigationType() reads 'REPLACE'
// Review Focus 3: reduced motion
matchMedia reduce true, click 'Skills' → behavior 'auto'
// Review Focus 5: from the not found page
at '/nope' click 'Skills' → path() === '/skills' and #skills exists
// section copy link
click the Copy link button inside #skills → writeText called with window.location.origin + '/skills'
// active highlight
render <TopBar active="projects" /> → link 'Projects' has aria-current="location"
```

  In `entry-server.test.jsx`, add: `render('/skills').html` contains `id="experience"`, `id="skills"` and `Where I have worked`. Keep the 404 tests. In `layout.test.jsx`, change the Copy link tests to pass `path="/skills"` and expect `origin + '/skills'`, keep both failure tests, and replace the old `aria-current="page"` test with the `active` test above.
- [ ] **Step 2:** Run `npm test`. Expected: the new tests FAIL.
- [ ] **Step 3: Implement** the interfaces above. Delete `PageHeader.jsx`, `ScrollManager.jsx`, `ScrollManager.test.jsx`. The old page components may stay until their sections replace them in Tasks 4 to 7, but `App` no longer imports them.
- [ ] **Step 4:** Run `npm test`. Expected: PASS (the old page tests still pass because they render the page components directly).
- [ ] **Step 5:** Commit `feat: one page shell with section addresses and in page navigation`.

### Task 4: Hero

**Files:**
- Create: `src/components/sections/Hero.jsx`, `src/components/sections/Hero.test.jsx`
- Delete: `src/components/pages/HomePage.jsx`, `HomePage.test.jsx`

- [ ] **Step 1: Write the failing test**

```jsx
getByRole('heading', { level: 1 }) text 'I build the pipeline, the data model, and the dashboard.'
getByText('and the dashboard.') has class 'text-accent'
getByText('Senior Business Intelligence Engineer at Nutanix')   // badge
getByText(profile.heroLead)
links: 'View projects' → '/projects', 'Download resume' → '/Rishikesh_Gundla_Resume.pdf', 'Email me' → mailto, 'LinkedIn' → profile.linkedin
getByRole('img', { name: profile.name })
both badge titles and all four fact labels and values are present
```

- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement** per spec 3.3 item 2 and the prototype: tinted gradient background, two columns (1.25fr and 1fr, 64 px gap) on desktop, photo with radius 32 px and shadow `0 30px 60px rgba(14,23,38,.12)`, badges absolutely placed (left bottom and right top) and hidden below 640 px in favour of a plain row under the photo, fact cards in a four column grid below (two per row below 768 px). View projects scrolls in page like the top bar (reuse `scrollToSection` and `navigate('/projects', { replace: true })`). View projects and Download resume use `buttonPrimary`. Elements carry `data-reveal`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: hero section`.

### Task 5: Experience section

**Files:**
- Create: `src/components/sections/ExperienceSection.jsx`, `src/components/sections/ExperienceSection.test.jsx` (move the four v1 tests from `ExperiencePage.test.jsx`, render the section directly)
- Delete: `src/components/pages/ExperiencePage.jsx`, `ExperiencePage.test.jsx`

- [ ] **Step 1:** Move the tests and add `getByRole('heading', { level: 2, name: 'Where I have worked' })` and the intro `getByText(profile.summary[2])`. Company headings become `h3`, so update the order test to `level: 3`.
- [ ] **Step 2:** Run it. Expected: FAIL.
- [ ] **Step 3: Implement** with `SectionHeader` (id `experience`, path `/experience`) on a white background: the timeline from v1 with a 2 px line, 14 px teal ringed dots, no white cards (content sits on the page), company `h3`, teal role, dates right, bullets, Show all control, Nutanix chips. Each job carries `data-reveal`.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: experience section`.

### Task 6: Projects section

**Files:**
- Create: `src/components/sections/ProjectsSection.jsx`, `src/components/sections/ProjectsSection.test.jsx` (move the v1 `ProjectsPage.test.jsx` cases)
- Move: `src/components/pages/projects/` to `src/components/sections/projects/`
- Delete: `src/components/pages/ProjectsPage.jsx`, `ProjectsPage.test.jsx`

**Interfaces:**
- Consumes: `route` (`kind`, `category`, `project`), `getRoute` for tab intros.
- Tab state: `const [tab, setTab] = useState(route.kind === 'projects' || route.kind === 'project' ? route.category ?? null : null)`. A `useEffect` on `route.path` sets the tab only when `route.kind === 'projects'`. Tab click: `setTab`, then `navigate(tab path, { replace: true, preventScrollReset: true })`. Card click: `navigate('/projects/<category>/<slug>', { preventScrollReset: true })` (push). Close: `navigate(tab ? '/projects/' + tab : '/projects', { replace: true, preventScrollReset: true })`. The v1 `location.state.from` logic is removed.

- [ ] **Step 1: Write the failing tests:** keep every v1 case (tab from address, All count, tab click changes address, popup from address, card click opens, Escape, close button, backdrop, View Project does not open the popup, All tab context returns to `/projects`, focus returns to the card, Tab trapped, broken image on mount, broken image event). Add:

```jsx
// Review Focus 4: tab survives leaving the section
at '/projects' click tab 'SQL' → click top bar 'Skills' → tab 'SQL' still aria-selected="true", path() === '/skills'
// heading and intro
getByRole('heading', { level: 2, name: 'Things I have built' }); intro text follows the active tab
```

- [ ] **Step 2:** Run them. Expected: the new cases FAIL.
- [ ] **Step 3: Implement** on the band background (`bg-band`): `SectionHeader` (id `projects`, path = current tab path), tabs as rounded 10 px pills (active ink filled), three column grid of `card` styled project cards (no border, `shadow-card`, `motion-safe:transition motion-safe:hover:-translate-y-1 hover:shadow-cardHover`), screenshot on top. Popup keeps v1 markup in the new tokens.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: projects section with persistent tab`.

### Task 7: Skills, Certifications and Education, Contact, Footer

**Files:**
- Create: `src/components/sections/{SkillsSection,CertificationsSection,ContactSection}.jsx` and a test file each (move the v1 Skills, Certifications and Contact tests)
- Modify: `src/components/layout/Footer.jsx`
- Delete: `src/components/pages/{SkillsPage,CertificationsPage,ContactPage}.jsx` and their tests

- [ ] **Step 1: Write the failing tests:** move the v1 assertions (core tiles order, `6+ yrs`, use line, 48 skills across five groups, five Verify links in data order, `#education` exists with the corrected degree, contact links and Download resume). Add the headings `From the pipeline to the dashboard`, `Verified credentials`, `Get in touch`, and for each certification card a monogram (`DE`, `DA`, `TB`, `PBI`, `AZ` in data order: Databricks Data Engineer, Databricks Data Analyst, Tableau, Power BI, Azure).
- [ ] **Step 2:** Run them. Expected: FAIL.
- [ ] **Step 3: Implement.** Skills on white: five core cards (`card`), then five columns with plain lists. Certifications on the band: five cards in a row (two per row below 768 px, centred, monogram tile 52 px with tint background), each a link with hover lift, then `h3` "Education" with `id="education"` and the two degrees as plain blocks with the academic cap icon. Contact: a rounded 28 px band with the teal gradient (`#0f766e` to `#0e5a54`), white text, heading, the email and the three profile links, buttons Email me and Download resume (white). Footer: one line with name, title and the four links.
- [ ] **Step 4:** Run `npm test`. Expected: PASS.
- [ ] **Step 5:** Commit `feat: skills, certifications, education and contact sections`.

### Task 8: Clean up, verify, local review

- [ ] **Step 1:** Delete anything under `src/components/pages/` except `NotFoundPage.jsx`, restyle `NotFoundPage.jsx` with the new tokens (`card`, `buttonPrimary`), and remove any unused export in `ui.js`. Run `rg "PageHeader|ScrollManager|HomePage|ExperiencePage|SkillsPage|CertificationsPage|ContactPage|ProjectsPage|rounded-panel|bg-page" src`. Expected: no matches.
- [ ] **Step 2:** Run `npm run lint`, `npm test`, `npm run build`, `npm run check:prerender`. Expected: clean lint, all tests pass, every path OK.
- [ ] **Step 3:** Serve with `npx serve dist -l tcp://0.0.0.0:5180`. Open `/`, `/experience`, `/projects/sql`, one popup address, `/skills`, `/certifications`, `/contact`, `/nope` in a browser at 1366 px and 390 px wide. Check each lands on its section below the bar, sections fade in, cards lift on hover, and the layout matches the prototype.
- [ ] **Step 4:** Commit `chore: remove v1 page components`.
- [ ] **Step 5: STOP for Rishi's review** in his browser and on Pad and phone (`http://192.168.0.5:5180`). Do not merge, push or deploy.
