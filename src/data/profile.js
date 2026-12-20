import { LOGO } from '../site/logos'

const tableauPublic = 'https://public.tableau.com/app/profile/rishikeshgundla'
const email = 'gundlarishikesh@gmail.com'
const linkedin = 'https://linkedin.com/in/rishikeshgundla'
const github = 'https://github.com/rishigundla'

// Headline approved by Rishi in the v3 review. The accent part shows in teal.
const headline = {
  lead: 'Data Engineering and Analytics, ',
  accent: 'built end to end from raw data to trusted insights',
}

export const profile = {
  name: 'Rishikesh Gundla',
  role: 'Senior Business Intelligence Engineer',
  roleShort: 'Senior BI Engineer',
  company: 'Nutanix',
  photo: '/profile.jpeg',
  headline,
  lead: headline.lead + headline.accent,
  summary: [
    'Senior Business Intelligence Engineer with over six years of experience across SaaS, analytics consulting, and ad tech, blending Data Engineering, Business Intelligence, and AI driven automation to help organizations make smarter, faster, and more trusted decisions.',
    'At Nutanix, I build Medallion pipelines on Databricks with PySpark and data quality checks, model Gold tables in SQL, define governed KPIs in Unity Catalog Metric Views, and deliver Power BI, Tableau, and AI/BI Dashboards with Genie Agents for conversational analytics.',
    'Core strength is end to end ownership: understanding the business question, translating it into modern data architecture, and delivering reliable, governed pipelines, data models, and dashboards.',
  ],
  heroLead:
    'Six years across SaaS, analytics consulting, and ad tech, blending Data Engineering, Business Intelligence, and AI driven automation to help organizations make smarter, faster, and more trusted decisions.',
  // Photo badges in display order: top left, right upper, right lower, bottom left.
  badges: [
    { title: 'Tableau Viz of the Day', sub: 'Featured author', logo: LOGO.tableau },
    { title: 'Tableau Certified', sub: 'Desktop Specialist', logo: LOGO.tableau },
    { title: 'Power BI Certified', sub: 'Data Analyst Associate', logo: LOGO.powerBi },
    { title: '2x Databricks Certified', sub: 'Data Engineer & Data Analyst', logo: LOGO.databricks },
  ],
  facts: [
    { label: 'Current role', value: 'Senior BI Engineer' },
    { label: 'Experience', value: '6+ years' },
    { label: 'Engineering stack', value: 'Databricks & SQL & PySpark' },
    { label: 'BI stack', value: 'Power BI & Tableau' },
  ],
  socials: [
    { label: 'Email', href: `mailto:${email}`, logo: LOGO.gmail },
    { label: 'LinkedIn', href: linkedin, logo: LOGO.linkedin },
    { label: 'GitHub', href: github, logo: LOGO.github },
    { label: 'Tableau Public', href: tableauPublic, logo: LOGO.tableau },
  ],
  email,
  linkedin,
  github,
  tableauPublic,
  resume: '/Rishikesh_Gundla_Resume.pdf',
  tiles: {
    experience: '6+ years',
    recognition: { label: 'Tableau Viz of the Day', href: tableauPublic },
    coreStack: ['Databricks', 'PySpark', 'SQL', 'Tableau', 'Power BI'],
  },
}
