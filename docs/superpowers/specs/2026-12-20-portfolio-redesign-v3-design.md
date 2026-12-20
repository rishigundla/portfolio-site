# Portfolio site redesign v3: review changes on the one page site

Date: 2026-12-20. Branch: `redesign-portfolio`. Builds on `2026-12-20-portfolio-redesign-v2-design.md`. Everything in v2 not changed here still holds (one page, direction B tokens, prerendered addresses, reveal motion, copy rules, test suite).

Visual references, approved by Rishi in three rounds in the visual companion:

1. `docs/superpowers/specs/2026-12-20-v3-round1.html`: certification badge images, Education design, all skills rows (option B), project hover.
2. `docs/superpowers/specs/2026-12-20-v3-round2.html`: hero badges, project tabs (option C), card style (option A), certifications with the circle on every card.
3. `docs/superpowers/specs/2026-12-20-v3-round3.html`: hero buttons (option D), tag position (option D), fact labels (option C), Skills section with the years chart (option C).

They are references for look and feel, not code to copy. Where a round changed an earlier pick, the later round wins.

## 1. Why

Rishi reviewed the v2 build and listed 21 changes. He wants a recruiter to scan the page fast, to see real company logos, and to see sharp project screenshots. Nothing should look flat or bland.

## 2. Goals and non goals

Goals:

1. Apply every change in section 3 exactly as picked.
2. Every logo is the official company logo (a rule from Rishi).
3. Thumbnails look sharp and load fast.

Non goals:

1. No change to any project, experience, skills or certification text, except the fields named in section 3.
2. No dark theme, no animated background, no new pages beyond Education.

## 3. Changes

### 3.1 Top bar

1. Remove the Resume button.
2. Links, in order: Experience, Projects, Skills, Certifications, Education. Contact is removed.

### 3.2 Hero

1. Headline, exact text: "Data Engineering and Analytics, " followed by the teal part "built end to end from raw data to trusted insights". No period. `profile.lead` holds the full sentence.
2. Buttons (round 3, option D): rounded pills (radius 999 px, padding about 12 px by 18 px, weight 700, 14 px).
   1. View projects: solid accent `#0f766e`, white text, a folder icon before the label, soft teal shadow.
   2. Download resume: background `#f1f7f6`, border `#c7ebe4`, text `#0e5a54`, a download icon before the label.
   3. Both lift 2 px on hover. Under reduced motion they do not move.
3. After the buttons: a thin vertical divider, then four square icon links (40 px, white, 1 px line border, radius 10 px, official logo 20 px): Email (Gmail logo, `mailto:`), LinkedIn, GitHub, Tableau Public. Each has an `aria-label` and a `title` with its name. Hover changes the border to the accent. On a phone the icons wrap to their own line.
4. Photo badges, four, each a white floating card with the official logo in a 26 px tile, a bold title and a sub line:
   1. Tableau Viz of the Day, "Featured author", top left.
   2. Tableau Certified, "Desktop Specialist", right side, upper.
   3. Power BI Certified, "Data Analyst Associate", right side, lower.
   4. 2x Databricks Certified, "Data Engineer & Data Analyst", bottom left.
   Below 640 px wide the four badges sit in a 2 by 2 grid under the photo.
5. Fact cards: Current role, "Senior BI Engineer". Experience, "6+ years". Engineering stack, "Databricks & SQL & PySpark" (never wraps). BI stack, "Power BI & Tableau". The `&` sign is Rishi's wording.

### 3.3 Experience

Every job shows a skills row (same chip style as Nutanix today). Lists, confirmed by Rishi:

1. Nutanix (unchanged): Databricks, PySpark, SQL, Unity Catalog, Power BI, Tableau, Genie Agents.
2. phData: Tableau, Tableau Prep, Power BI, DAX, Power Query, SQL.
3. ScatterPie Analytics: Tableau, Tableau Prep, Alteryx, SQL.
4. Media.net: SQL, A/B Testing, KPI Reporting, Ad Monetization.

### 3.4 Projects

1. Category tabs (round 2, option C): underline tabs on one line with a bottom rule. Each tab: logo (none for All, database symbol for SQL, official logo for the rest), label, count pill. The active tab has a 2.5 px accent underline, ink text and a tinted count pill (`#f1f7f6` background, accent text). Counts come from the data (today All 26, Databricks 11, SQL 1, Power BI 8, Tableau 6). On a phone the row scrolls sideways instead of wrapping.
2. Card layout (round 3, option D), top to bottom:
   1. Thumbnail, 16:9, `object-fit: cover`, top aligned.
   2. Title.
   3. Tag chips right under the title: pill chips with the tool logo (13 px) and name, `#f6f8fb` background, 1 px line border.
   4. Description, clamped to 2 lines.
   5. A full width link button at the bottom (1 px line border, radius 10 px). Its label names the destination, from the link's host:
      - `github.com`: GitHub logo and "GitHub ↗".
      - `app.powerbi.com` or `public.tableau.com`: chart icon and "Live dashboard ↗".
      - any other host: external link icon and "View project ↗".
      - no link: a muted, non interactive "Coming soon".
3. Link button hover: background `#f1f7f6`, border accent, text `#0e5a54`. The chart and external icons follow the text color. Official logos keep their own colors, which stay readable on the light hover background. The button never turns dark on hover (Rishi asked that the icon and text look correct on hover).
4. The project popup uses the same link button (same label rule, look and hover), so the popup never contradicts its card.
5. Card hover (as on the original site): a grey tint `rgba(14,23,38,.55)` over the thumbnail with a white pill "View details" and an eye icon in the center, the image scales to 1.03, and the card lifts 3 px. Clicking the card or thumbnail opens the popup, as today. Keyboard focus on the card shows the same tint.
6. Sharp thumbnails:
   1. Every card uses a local copy at `public/projects/thumbs/<slug>.jpg`, 800 px wide, made once with high quality resizing and committed. The popup keeps the original full size image.
   2. The copies are made by a committed script, `scripts/make-thumbs.ps1`, that uses the image tools built into Windows (.NET System.Drawing, high quality bicubic resizing). No new npm dependency. It reads each card's original (the local file in `public/projects/`, or a downloaded copy of a GitHub original kept in `scripts/thumb-sources/`, which is gitignored) and writes the JPEG. Rerunning it rebuilds every copy.
   3. The 12 GitHub hosted originals (about 7.4 MB together, one is 2.3 MB) get local thumbnail copies too, so the page no longer pulls full size diagrams from GitHub.
   4. The site container widens from 1140 px to 1240 px for every section, so cards are about 375 px wide.

### 3.5 Skills

1. The "Core stack" heading stays.
2. Core stack as one chart card (round 3, option C): one row per tool, in today's order. Columns: logo tile and name (about 170 px), a bar with the years label after it, and the use line. Bar width is the tool's years divided by 6 (the longest) times 78 percent of the bar column, accent gradient `#0f766e` to `#14a394`, 12 px tall. Label "6+ years" in bold. On a phone each row stacks: name, bar, use line.
3. All skills by area (round 1, option B): one row per group, in resume order. Left: an icon tile and the group name with "N skills". Right: every skill as a chip. Skills that are one of the five core tools are solid accent chips with white text. Icons: database (Lakehouse and Data Engineering), shield (Data Modeling and Governance), gear (DevOps and Optimization), bar chart (BI and Visualization), sparkle (AI and Productivity). On a phone the label sits above the chips.

### 3.6 Certifications

1. Layout (round 2): the two Databricks credentials as large featured cards in a row (80 px badge tile, name 17 px, "Verify credential ↗"), then the other three as smaller cards in a row of three (60 px badge tile, "Verify ↗").
2. Every card has a soft circle in the top right corner in its brand tint: Databricks red, Tableau orange, Power BI yellow, Azure blue. The badge tile uses the matching light tint.
3. Badge images as on the original site: the Databricks logo for both Databricks cards, and the existing Tableau and Microsoft badge files.
4. Each name fits in 2 lines: a small uppercase issuer label above, and the rest of the official name below. Data fields `issuerLabel` and `shortName` hold them, and the card's accessible name is the full `title`:
   - Databricks Certified / Data Engineer Associate
   - Databricks Certified / Data Analyst Associate
   - Tableau / Desktop Specialist
   - Microsoft Certified / Power BI Data Analyst Associate
   - Microsoft Certified / Azure Data Fundamentals
5. The whole card links to the credential page, as today. The letter monograms are removed.

### 3.7 Education, its own section

1. New section after Certifications, id `education`, address `/education`, kicker "Education", title "Where I studied".
2. Two cards side by side (one column on a phone): graduation cap icon tile, institution name, degree in accent bold, field below it, the full institution name in muted text when it differs from the short name, and the period in a small pill.

### 3.8 Removed

1. The Contact section. The footer keeps its Email, LinkedIn, GitHub and Tableau Public links.
2. Every Copy link button and the `CopyLinkButton` component.

## 4. Addresses

| Address | Change |
| --- | --- |
| `/education` | Becomes a real prerendered page that lands on the Education section. The Vercel redirect to `/certifications#education` is removed. |
| `/contact` | No longer a page. A Vercel redirect sends it to `/`. |
| `/certifications` | Title becomes "Certifications \| Rishikesh Gundla". |

All other addresses behave as in v2. `allPaths()` returns 36 paths: the same 36 minus `/contact` plus `/education`.

## 5. Logos

Official logo files live in `public/logos/` and are served by the site itself, never loaded from another host at run time: `databricks.svg`, `spark.svg`, `tableau.svg`, `power-bi.svg`, `figma.svg`, `linkedin.svg`, `github.svg`, `gmail.svg`. Source: the Iconify `logos` set (Spark from Simple Icons). Saving them needs Rishi's permission, asked at plan approval. SQL has no company logo and uses a database symbol.

## 6. Approaches considered

For the whole change set, two ways were weighed:

1. Edit the existing v2 components in place, section by section, with tests per section. Chosen: the structure (one page, routes, reveal, tab state) is sound, and every change is local to a section.
2. Rebuild the sections from the mockup HTML. Rejected: it would throw away tested behaviour (popup focus, tab state, landing scroll) for no gain.

The design choices inside each section were picked by Rishi from the options in the three rounds.

## 7. Calls I made (Rishi to check)

1. Container width 1140 px to 1240 px for the whole site, to make cards wider.
2. Thumbnails as 800 px wide JPEG copies (quality about 88), made by a committed script.
3. Link button label rule by host, including the "View project ↗" fallback.
4. Page copy for `/education`: title "Education | Rishikesh Gundla", description "Post Graduate Program in Data Science from IIIT Bangalore and a Bachelor of Engineering in Electronics and Telecommunication Engineering."
5. `/certifications` description: "Databricks, Microsoft and Tableau certifications, each linked to its credential page."
6. `/contact` redirects to the top of the page.
7. Section bands: Hero tint, Experience white, Projects band, Skills white, Certifications band, Education white.
8. Phone behaviour: tabs scroll sideways, badges in a 2 by 2 grid, chart rows stack.
9. The popup's link button matches the card's (raised by the builder check).
10. Thumbnails are made with the image tools built into Windows, so no new npm dependency (raised by the builder check).

## 8. Left to the builder

Exact spacing, the icon drawings for folder, download, eye, chart, external link and the five area icons (simple line icons in the style of the mockups), and component boundaries.
