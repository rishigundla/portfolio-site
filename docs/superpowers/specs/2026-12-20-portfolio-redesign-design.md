# Portfolio site redesign: design

Date: 2026-12-20. Owner: Rishikesh Gundla. Branch: `redesign-portfolio` (worktree `Documents/portfolio-site-redesign`). Live site: `https://rishikeshgundla.vercel.app`, deployed by Vercel from pushes to `main`.

Approved mockups (visual reference, not code to copy): `Documents/portfolio-redesign-review/.superpowers/brainstorm/1789-1797760583/content/`. The files that hold the decisions are `home-style-v4.html` (home), `projects-databricks.html` (header, breadcrumb, tabs and Copy link only, the card layout there was not chosen), `experience.html` option A, `skills-v3.html` with the Core stack from `core-stack.html` option 3.

## 1. Intent and why

The current site reads as generic AI output: an animated background and many effects. Rishi wants a fresh, neat, professional site that a recruiter can use as a one stop place:

1. Scan the profile in about 30 seconds and leave knowing the current role, a work summary, the certifications, and how to make contact.
2. Want to explore further, and move around easily.
3. Check, verify and validate the work (GitHub repos, live dashboards, credential pages).
4. Share a link to one section (for example the Databricks projects) with a hiring manager, who lands on that section and can then explore the rest. The same links go into the resume, LinkedIn and Naukri.

The content matters more than the visual design. The site should feel light and smooth.

Audience: recruiters and hiring managers for Data Analyst, BI Analyst, Data Engineer and BI Engineer roles.

## 2. Goals, non goals, anti goals

Goals:

1. Every section has its own real address that works when opened directly and when shared.
2. The home page answers the four 30 second questions without scrolling on a laptop.
3. Every claim that can be verified links to its proof.
4. Copy matches the confirmed resume (`Documents/resume-builder/general-resume-2026-12/content.md`) and the other profiles.
5. Works well on laptop, OnePlus Pad 3 (landscape and portrait) and phone.

Non goals:

1. No blog, no CMS, no analytics dashboard, no contact form backend.
2. No change to project content beyond the copy fixes in section 7.
3. No AI portfolio content (Dashboard Factory, Narrative Generator, Sprint Intelligence stay removed).

Anti goals (failure even if it works):

1. Any animated background, particles, glow, parallax, scroll reveal, card lift or spring motion.
2. A shared link that opens the top of a long page instead of the section.
3. Decorative UI that competes with the content.

## 3. Constraints

1. Copy rules: no em dashes, en dashes, hyphens between words, or semicolons in prose. No contractions. `+` allowed (for example `6+ years`). Lists stay lists.
2. Title used on the site is only "Senior Business Intelligence Engineer" (short form "Senior BI Engineer" in tight tiles). No target role names in the headline or summary.
3. No Python claims anywhere. No numbers or metrics in job bullets. Project descriptions may keep their numbers.
4. Contact details: email `gundlarishikesh@gmail.com` (same as the resume), LinkedIn `linkedin.com/in/rishikeshgundla`, GitHub `github.com/rishigundla`, Tableau Public `public.tableau.com/app/profile/rishikeshgundla`.
5. Resume PDF stays at `public/Rishikesh_Gundla_Resume.pdf` (replaced only after a resume rebuild, with Rishi's go ahead).
6. Nothing merges to `main`, pushes or deploys without Rishi's approval.

## 4. Approaches

| Approach | What it is | Trade offs | Decision |
| --- | --- | --- | --- |
| A. Same tools, real page addresses | React + Vite + Tailwind as today, with routing where every address is prerendered to its own HTML file at build time | Reuses the project data, images and the kept sections. Per page link previews. Still a JavaScript app, slightly heavier than B | **Chosen by Rishi** |
| B. Astro rewrite | Plain HTML pages, JavaScript only for tabs and popups | Lightest and fastest, but every section is rewritten in a new tool, including the ones Rishi wants kept unchanged, so more risk of drift and more work | Rejected |
| C. One long page with `#section` links | Current structure with hash anchors | Simplest, but shared links only jump down the page and all share one preview, which breaks the shareable link idea | Rejected |

## 5. Decided design

### 5.1 Look

Cool grey cards, chosen from three directions:

| Token | Value |
| --- | --- |
| Page background | `#f3f5f7` |
| Panel and tile background | `#ffffff`, border `#e2e8f0`, radius 12 px |
| Heading text | `#0f172a` |
| Body text | `#334155` |
| Muted text and small caps labels | `#64748b` |
| Accent (role line, primary buttons, active nav, links) | `#0f766e` |
| Chip | background `#ecfdf9`, border `#c7ebe4`, text `#115e59`, fully rounded |

Motion rule: content panels, tiles and cards never move. Links and buttons change colour on hover. Clickable cards (Projects) change border colour on hover. Nothing else animates.

### 5.2 Global frame (every page)

1. Top bar: name on the left (links to `/`), then Experience, Projects, Skills, Certifications, Contact, and a filled teal Resume button that opens the PDF. The current page is shown in teal.
2. Section pages open with a breadcrumb where useful (for example "Projects / Databricks"), the page title, a one line intro, and a Copy link button that copies the current address.
3. Contact stays one click away on every page (Resume button in the top bar, contact links in the footer).

### 5.3 Addresses

| Address | Page |
| --- | --- |
| `/` | Home, the 30 second overview |
| `/experience` | Experience timeline |
| `/projects` | Projects, All tab |
| `/projects/databricks`, `/projects/sql`, `/projects/power-bi`, `/projects/tableau` | Projects with that tab selected |
| `/projects/<category>/<project-slug>` | Projects with that project's popup open. Closing the popup goes to `/projects/<category>` |
| `/skills` | Skills |
| `/certifications` | Certifications and Education |
| `/contact` | Contact |
| `/resume` | The resume PDF |

### 5.4 Home (`/`)

Two columns of equal height on a laptop (left about 54 percent, right about 46 percent, 16 px gap).

Left panel, top to bottom:

1. Profile photo (`public/profile.jpeg`, round, about 76 px) beside the name and the teal role line "Senior Business Intelligence Engineer at Nutanix".
2. Bold lead line: "I build the pipeline, the data model, and the dashboard."
3. Three short paragraphs: the resume summary opening, the Nutanix sentence (with Power BI included), and the core strength line (text in `home-style-v4.html`).
4. Buttons pinned to the bottom of the panel: View projects (filled), Download resume (filled), Email me (outlined), LinkedIn (outlined).

Right column, tiles that together match the left panel's height, extra height shared evenly, content vertically centred:

1. Current role: Senior BI Engineer, Nutanix.
2. Experience: 6+ years.
3. Recognition: Tableau Viz of the Day, linking to Tableau Public.
4. Core stack: Databricks, PySpark, SQL, Tableau, Power BI.
5. Certifications: five chips (short names), each linking to its credential page.

### 5.5 Experience (`/experience`)

One column timeline, newest first, a line with dots on the left (the current job's dot is teal, past jobs grey). Each job is a white panel with company, role in teal, and dates on the right.

1. Nutanix: all 11 resume bullets visible, no Show all control, followed by skill chips.
2. phData, ScatterPie Analytics, Media.net: the first one or two bullets visible, then a "Show all N points" control that expands in place.
3. ScatterPie Analytics: one panel with two roles, Data Analyst (Jan 2022 to Apr 2023) and Junior Data Analyst (Aug 2021 to Jan 2022) beneath it. The bullets split exactly as on LinkedIn and Naukri (both approved by Rishi, see `profiles/naukri.md`): Data Analyst has the four resume bullets, Junior Data Analyst has "Designed Tableau dashboards for clients to deliver insights and support process improvement." and "Analyzed large datasets to identify trends and patterns, shared with clients through clear visualizations."

Bullets and dates for the other jobs come word for word from `content.md`.

### 5.6 Projects (`/projects` and below)

Kept as on the current site (`src/components/Projects.jsx`): filter tabs (All, Databricks, SQL, Power BI, Tableau), the card grid with thumbnail, title, two line description, tags and View Project button, and the popup with Problem, Approach and Impact. Changes:

1. New colours and the global frame.
2. Tabs and popups are driven by the address (section 5.3).
3. Hover lift and dark thumbnail overlay removed. Border colour change on hover instead. The popup opens without spring motion.
4. Copy fixes only, see section 7.

### 5.7 Skills (`/skills`)

1. Core stack: five tiles in a row (Databricks, PySpark, SQL, Tableau, Power BI), each with the tool name, a small years badge (2+, 2+, 6+, 5+, 3+ from the Naukri IT skills) and one line on how it is used, from the resume (text in `core-stack.html` option 3).
2. "All skills by area": one white panel split into five columns, the five resume Skills groups with plain lists, word for word from the resume. The core tools also appear in their columns.

### 5.8 Certifications and Education

Kept as on the current site (`Certifications.jsx`, `Education.jsx`) in the new colours, without the scroll reveal motion. Both live on `/certifications`, Certifications first and Education below it, page title "Certifications and Education". The top bar label stays "Certifications". `/education` redirects to `/certifications#education`. (Designer's call.) Fix: the degree reads "Bachelor of Engineering, Electronics and Telecommunication Engineering", as on the certificate.

### 5.9 Contact (`/contact`)

Email, LinkedIn, GitHub and Tableau Public, as on the current site, plus the resume download.

## 6. Removed

`GlobalBackground.jsx`, the framer motion dependency, `useScrollReveal`, all hover lift and overlay effects, the AI Engineering cards, and the dark theme with its toggle and `ThemeProvider` (light only, Rishi 2026-12-20).

## 7. Content changes that need Rishi's approval

Each change is shown to Rishi before it replaces the current text.

1. Project copy: remove hyphens and em dashes, rename Delta Live Tables to Spark Declarative Pipelines, keep the meaning.
2. Databricks project count (decided 2026-12-20): the site keeps all 11 Databricks projects. The resume project line changes from 10 to 11, done in the resume builder with the ATS check before and after, separately from this build.

3. New short copy: tab intros, page intros, and the title and description for every address. Claude drafts them from resume and LinkedIn wording and shows them to Rishi in one batch before they go in.

## 8. Link previews

Every address gets its own title and description. All pages share one preview image (`og:image`): a plain card with the name, the role line and the site address in the site colours. No per page images. (Designer's call.)

## 9. Process

1. Build in the worktree on `redesign-portfolio`, run locally.
2. Rishi reviews on laptop, Pad (landscape and portrait) and phone.
3. Merge to `main` and push only after Rishi approves. Vercel deploys from `main`.
4. After launch, the section links can be added to the resume, LinkedIn and Naukri (each change approved, resume changes with the ATS check).

## 10. Left to the builder

1. The routing library and the prerender setup, as long as every address in 5.3 is a real HTML file with its own title and description, and an unknown address shows a simple not found page with a link home.
2. Font: a system font stack unless Rishi asks otherwise.
3. Component structure and file layout.
4. Phone and Pad layouts that follow the notes in the mockups (columns stack, the five skill columns become stacked lists, the timeline stays one column).
