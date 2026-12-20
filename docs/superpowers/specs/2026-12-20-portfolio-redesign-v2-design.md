# Portfolio site redesign v2: one page, direction B

Date: 2026-12-20. Branch: `redesign-portfolio`. Supersedes the visual and page structure parts of `2026-12-20-portfolio-redesign-design.md` (v1). Everything in v1 not changed here still holds.

Visual reference: `docs/superpowers/specs/2026-12-20-direction-b-prototype.html` (open it in a browser and scroll). It is a reference for look and feel, not code to copy, and it shows only part of the real content.

## 1. Why v2

Rishi reviewed the v1 build in his browser and rejected it: it looked like a PowerPoint. His reasons, all four selected:

1. Everything is a white box.
2. Too plain and flat.
3. Separate pages.
4. Generic typography and spacing.

From the previous live site he wants back: one page scroll, a hero section, and subtle motion. The animated background stays out. The dark theme stays out. He then chose direction B from three full scrolling prototypes.

## 2. Kept from v1

1. All content and the approved copy: `src/data/*` (including the 69 approved project fixes) and the page titles, descriptions and intros in `src/site/routes.js`.
2. The address table: every v1 address still exists, is prerendered to its own file, and has its own title, description and preview tags. Wrong addresses give the not found page.
3. Experience rules: newest first, all 11 Nutanix points visible, other jobs show their first two points with "Show all", ScatterPie as one entry with two roles.
4. Projects behaviour: tabs All, Databricks, SQL, Power BI, Tableau, cards with screenshot, title, description, tags and View Project, and the popup with Problem, Approach and Impact, opened and closed by address, Escape, close button or backdrop, with focus trapped and returned.
5. Skills content: the five core tools with years and use line, then the five resume groups with every skill.
6. Certifications with credential links, Education with the corrected degree, contact details, light theme only, prerendering, the test suite, the copy rules.

## 3. What changes

### 3.1 One page

All sections live on one scrolling page, in this order: Hero, Experience, Projects, Skills, Certifications (with Education below it), Contact.

Every address renders this same page:

| Address | On load |
| --- | --- |
| `/` | Top of the page |
| `/experience`, `/skills`, `/certifications`, `/contact` | Scrolled to that section |
| `/projects` | Scrolled to Projects, All tab |
| `/projects/<category>` | Scrolled to Projects, that tab selected |
| `/projects/<category>/<slug>` | Scrolled to Projects, that tab selected, popup open |
| `/education` | Redirect to `/certifications#education` (unchanged) |

The top bar links scroll smoothly to their section and replace the address with the section's address (for example `/skills`), without adding a Back button step. The tab title and description follow that address. Scrolling by hand does not change the address. While scrolling, the top bar highlights the section in view. (Designer's calls.)

The selected project tab is set from the address on load and by tab clicks (which replace the address with `/projects/<category>`). Leaving the Projects section, for example by clicking Skills in the top bar, keeps the selected tab. (Designer's call.)

### 3.2 Look (direction B)

| Token | Value |
| --- | --- |
| Font | Plus Jakarta Sans, weights 400, 500, 600, 700, 800 |
| Ink (headings) | `#0e1726` |
| Body text | `#43506a` |
| Muted | `#7c879c` |
| Lines | `#e3e8ef` |
| Accent | `#0f766e` |
| Hero tint | gradient from `#f1f7f6` to white |
| Alternate section band | `#f6f8fb` |
| Cards | white, no border, soft shadow `0 1px 2px rgba(14,23,38,.06), 0 8px 24px rgba(14,23,38,.06)`, radius 18 to 20 px |
| Buttons | radius 12 px. Primary teal with a soft teal shadow, secondary white with a line border |

Sections alternate white and the pale band: Experience white, Projects band, Skills white, Certifications band. Content sits directly on the section background. Cards are used only for projects, core skills, certifications and the four hero facts.

### 3.3 Sections

1. Top bar: sticky, translucent white with blur. Name on the left, section links, teal Resume button.
2. Hero (tinted gradient):
   - Left: a pill badge "Senior Business Intelligence Engineer at Nutanix", the headline "I build the pipeline, the data model, and the dashboard." with "and the dashboard." in teal, a lead paragraph (wording chosen by Rishi in the copy batch, see 3.5), and the buttons View projects (filled), Download resume (filled, Rishi asked for it to be highlighted in v1), Email me and LinkedIn (outlined).
   - Right: the profile photo, large, rounded, with a soft shadow, and two floating badges: "2x Databricks Certified" with "Data Engineer · Data Analyst", and "Tableau Viz of the Day" with "Featured author".
   - Below, full width: four fact cards: Current role (Senior BI Engineer), Experience (6+ years), Core stack (Databricks · SQL · PySpark), BI tools (Power BI · Tableau).
3. Experience: kicker "Experience", heading "Where I have worked", intro = the core strength line from the summary. One column timeline with teal dots and a thin line. Each job: company, teal role, dates on the right, bullets, Show all control where needed. Nutanix skill chips stay.
4. Projects: kicker "Projects", heading "Things I have built", intro from the routes table for the active tab. Tabs, then a three column grid of shadowed cards.
5. Skills: kicker "Skills", heading "From the pipeline to the dashboard". Five core cards (name, years, use line), then the five groups as columns with plain lists.
6. Certifications: kicker "Certifications", heading "Verified credentials". Five cards in a row, each with a small teal monogram tile, the name and "Verify ↗", linking to the credential. Then a subheading "Education" (anchor `#education`) with the two degrees.
7. Contact: a teal gradient band (`#0f766e` to `#0e5a54`), heading "Get in touch", the email and profile links, buttons Email me and Download resume.
8. Footer: one line with the name and title and the four profile links.

Every section heading has a small "Copy link" button that copies that section's address (`/skills` and so on), keeping the v1 behaviour for missing or rejecting clipboards.

### 3.4 Motion

1. Reveal: section headings, cards and timeline items fade in and rise 16 px over 600 ms the first time they enter the viewport. Items already in view on load show immediately.
2. Hover: project and certification cards lift 4 to 5 px with a deeper shadow. Primary buttons lift 2 px.
3. Smooth scrolling for top bar links.
4. When the visitor's system asks for reduced motion, all of the above is off.
5. Content must never be hidden when JavaScript has not run: the hidden starting state applies only after the page script marks the document as ready, so the prerendered HTML is fully readable on its own.
6. No animated background, no parallax, no looping animation.

### 3.5 New copy that needs Rishi's approval

Shown to Rishi in one batch before it goes in:

1. Hero lead, two options. Recommended: the prototype's "Six years across SaaS, analytics consulting, and ad tech, blending Data Engineering, Business Intelligence, and AI driven automation to help organizations make smarter, faster, and more trusted decisions." (the badge above it already carries the title). Alternative: the resume summary's first paragraph word for word.
2. Kickers and headings: Where I have worked, Things I have built, From the pipeline to the dashboard, Verified credentials, Get in touch.
3. The two photo badges and the four hero facts.
4. Lines under the headings: Experience uses the core strength line, Projects uses the tab intro from the routes table, Skills has no line (its old intro is now the heading), Certifications keeps "Every certification links to its credential page.", Contact shows the email and profile links.

### 3.6 Content that moves or leaves the hero (designer's calls)

1. The summary's second paragraph (the Nutanix sentence) is not shown. The Nutanix bullets in Experience cover the same ground.
2. The v1 hero tiles for Recognition and Certifications are replaced by the photo badges, and the credential links live in the Certifications section.

## 4. Approach

The stack from v1 stays (React, Vite, Tailwind, React Router 7, prerendering). The pages become sections of one page component, and the address decides only the scroll target, the active tab and the popup. A full rewrite was not considered: the data, routes, prerender pipeline and most behaviour tests carry over, and Rishi asked only for a new look and structure.

## 5. Left to the builder

1. Self hosting the font (for example a fontsource package) rather than loading it from Google at runtime.
2. How scroll position and highlighting are implemented, as long as section addresses scroll on load and the top bar shows the section in view.
3. Phone and Pad layouts: hero stacks with the photo above or below the text, fact cards two per row, project grid one or two columns, skill groups stacked, certification cards two per row.
4. Which v1 tests change, as long as every behaviour in section 2 stays covered.
