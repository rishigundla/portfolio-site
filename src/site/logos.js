// Official company logos, served from public/logos (never from another host).
export const LOGO = {
  databricks: '/logos/databricks.svg',
  spark: '/logos/spark.svg',
  tableau: '/logos/tableau.svg',
  powerBi: '/logos/power-bi.svg',
  figma: '/logos/figma.svg',
  linkedin: '/logos/linkedin.svg',
  github: '/logos/github.svg',
  gmail: '/logos/gmail.svg',
}

// Tool names as they appear in tags and skills. SQL has no company logo.
const BY_NAME = {
  Databricks: LOGO.databricks,
  PySpark: LOGO.spark,
  'Power BI': LOGO.powerBi,
  Tableau: LOGO.tableau,
  Figma: LOGO.figma,
}

export function logoFor(name) {
  return BY_NAME[name] ?? null
}

// Small copies made by scripts/make-thumbs.ps1. The popup keeps the original.
export function thumbFor(project) {
  return `/projects/thumbs/${project.slug}.jpg`
}
