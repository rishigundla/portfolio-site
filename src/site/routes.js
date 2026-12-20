import { projects } from '../data/projects'

export const SITE_URL = 'https://rishikeshgundla.vercel.app'
const NAME = 'Rishikesh Gundla'

export const CATEGORIES = [
  { key: 'databricks', label: 'Databricks' },
  { key: 'sql', label: 'SQL' },
  { key: 'power-bi', label: 'Power BI' },
  { key: 'tableau', label: 'Tableau' },
]

// Page copy. Approved by Rishi in Task 3 of the redesign plan.
const PAGES = {
  '/': {
    kind: 'home',
    title: `${NAME} | Senior Business Intelligence Engineer`,
    description:
      'Senior Business Intelligence Engineer at Nutanix. Databricks pipelines, governed data models, and Power BI, Tableau and AI/BI dashboards.',
  },
  '/experience': {
    kind: 'experience',
    title: `Experience | ${NAME}`,
    description:
      'Six years across SaaS, analytics consulting, and ad tech at Nutanix, phData, ScatterPie Analytics and Media.net.',
    intro: 'Six years across SaaS, analytics consulting, and ad tech.',
  },
  '/projects': {
    kind: 'projects',
    title: `Projects | ${NAME}`,
    description:
      'Databricks pipelines, SQL analysis, and Power BI and Tableau dashboards, each linked to its code or live dashboard.',
    intro: 'Every project links to its code or its live dashboard.',
  },
  '/projects/databricks': {
    kind: 'projects',
    category: 'databricks',
    title: `Databricks projects | ${NAME}`,
    description:
      'End to end Medallion pipelines built with PySpark, Spark Declarative Pipelines, Auto Loader and Unity Catalog.',
    intro:
      'End to end Medallion pipelines built with PySpark, Spark Declarative Pipelines, Auto Loader and Unity Catalog. Every project links to its GitHub repo with code and architecture.',
  },
  '/projects/sql': {
    kind: 'projects',
    category: 'sql',
    title: `SQL projects | ${NAME}`,
    description:
      'Real world SQL analysis projects with complex joins, window functions and CTEs on Databricks SQL.',
    intro:
      'Real world SQL analysis projects with exploratory data analysis, complex joins, window functions and CTEs on Databricks SQL.',
  },
  '/projects/power-bi': {
    kind: 'projects',
    category: 'power-bi',
    title: `Power BI projects | ${NAME}`,
    description:
      'Interactive Power BI dashboards with custom visuals, DAX measures, drill through pages and custom tooltips.',
    intro:
      'Interactive Power BI dashboards designed in Figma, with custom visuals, DAX measures, drill through pages and custom tooltips. Each one opens live.',
  },
  '/projects/tableau': {
    kind: 'projects',
    category: 'tableau',
    title: `Tableau projects | ${NAME}`,
    description:
      'Data storytelling dashboards published on Tableau Public, including Tableau Viz of the Day features.',
    intro:
      'Data storytelling dashboards published on Tableau Public, including Tableau Viz of the Day features.',
  },
  '/skills': {
    kind: 'skills',
    title: `Skills | ${NAME}`,
    description:
      'Core stack and every skill by area, from Databricks pipelines to Power BI and Tableau dashboards.',
    intro: 'From the pipeline to the dashboard.',
  },
  '/certifications': {
    kind: 'certifications',
    title: `Certifications and Education | ${NAME}`,
    description:
      'Databricks, Microsoft and Tableau certifications with credential links, and a PG in Data Science from IIIT Bangalore.',
    intro: 'Every certification links to its credential page.',
  },
  '/contact': {
    kind: 'contact',
    title: `Contact | ${NAME}`,
    description:
      'Email, LinkedIn, GitHub and Tableau Public links for Rishikesh Gundla, plus the resume download.',
    intro: 'Email is the fastest way to reach me.',
  },
}

function shorten(text, max = 160) {
  if (text.length <= max) return text
  const cut = text.slice(0, max - 1)
  return `${cut.slice(0, cut.lastIndexOf(' '))}…`
}

function normalize(pathname) {
  const p = pathname.toLowerCase().replace(/\/+$/, '')
  return p === '' ? '/' : p
}

export function getRoute(pathname) {
  const path = normalize(pathname)
  if (PAGES[path]) return { path, ...PAGES[path] }
  const m = path.match(/^\/projects\/([a-z0-9-]+)\/([a-z0-9-]+)$/)
  if (!m) return null
  const project = projects.find((p) => p.slug === m[2] && p.category === m[1])
  if (!project) return null
  return {
    path,
    kind: 'project',
    category: project.category,
    project,
    title: `${project.title} | ${NAME}`,
    description: shorten(project.description),
  }
}

export function allPaths() {
  return [...Object.keys(PAGES), ...projects.map((p) => `/projects/${p.category}/${p.slug}`)]
}

function esc(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

export function headFor(route) {
  if (!route) {
    return [
      `<title>Page not found | ${NAME}</title>`,
      '<meta name="robots" content="noindex">',
    ].join('\n')
  }
  const url = `${SITE_URL}${route.path === '/' ? '' : route.path}`
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${esc(route.title)}">`,
    `<meta property="og:description" content="${esc(route.description)}">`,
    `<meta property="og:url" content="${url}">`,
    '<meta property="og:type" content="website">',
    `<meta property="og:image" content="${SITE_URL}/og.png">`,
    '<meta name="twitter:card" content="summary_large_image">',
  ].join('\n')
}

// Static hosts match files case sensitively, so a capitalised shared link
// would load the not found page. The client sends it to the canonical path.
export function redirectTarget(pathname, search, hash) {
  const route = getRoute(pathname)
  if (!route || route.path === pathname) return null
  return `${route.path}${search}${hash}`
}
