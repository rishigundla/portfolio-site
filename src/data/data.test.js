import { describe, expect, test } from 'vitest'
import { findCopyViolations } from '../site/copyRules'
import { profile } from './profile'
import { experience } from './experience'
import { skills } from './skills'
import { projects } from './projects'
import { certifications } from './certifications'
import { education } from './education'
import { sectionCopy } from './sectionCopy'

function allProse() {
  const out = [profile.lead, ...profile.summary, profile.role, profile.heroLead]
  out.push(profile.headline.lead, profile.headline.accent)
  for (const b of profile.badges) out.push(b.title, b.sub)
  for (const f of profile.facts) out.push(f.label, f.value)
  for (const s of Object.values(sectionCopy)) out.push(...Object.values(s))
  for (const job of experience) for (const role of job.roles) out.push(role.title, ...role.bullets)
  for (const c of skills.core) out.push(c.use)
  for (const p of projects) out.push(p.title, p.description, p.problem, p.approach, p.impact)
  for (const c of certifications) out.push(c.title, c.issuerLabel, c.shortName)
  for (const e of education) out.push(e.degree, e.field, e.period, e.fullName)
  return out.filter(Boolean)
}

describe('content data', () => {
  test('every prose field follows the copy rules', () => {
    for (const text of allProse()) expect(findCopyViolations(text), text).toEqual([])
  })
  test('Nutanix comes first and shows all 11 bullets', () => {
    expect(experience[0].company).toBe('Nutanix')
    expect(experience[0].roles[0].bullets).toHaveLength(11)
    expect(experience[0].roles[0].visible).toBe('all')
  })
  test('ScatterPie splits bullets across two roles as on LinkedIn and Naukri', () => {
    const sp = experience.find((j) => j.company === 'ScatterPie Analytics')
    expect(sp.roles.map((r) => r.title)).toEqual(['Data Analyst', 'Junior Data Analyst'])
    expect(sp.roles[0].bullets).toHaveLength(4)
    expect(sp.roles[1].bullets).toHaveLength(2)
  })
  test('site keeps 11 Databricks projects with unique slugs', () => {
    expect(projects.filter((p) => p.category === 'databricks')).toHaveLength(11)
    expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length)
  })
  test('skills use the five resume groups in order', () => {
    expect(skills.groups.map((g) => g.name)).toEqual([
      'Lakehouse & Data Engineering',
      'Data Modeling & Governance',
      'DevOps & Optimization',
      'BI & Visualization',
      'AI & Productivity',
    ])
  })
  test('hero copy matches the approved picks', () => {
    expect(profile.headline.lead + profile.headline.accent).toBe(
      'Data Engineering and Analytics, built end to end from raw data to trusted insights',
    )
    expect(profile.lead).toBe(profile.headline.lead + profile.headline.accent)
    expect(profile.badges.map((b) => b.title)).toEqual([
      'Tableau Viz of the Day',
      'Tableau Certified',
      'Power BI Certified',
      '2x Databricks Certified',
    ])
    expect(profile.badges[3].sub).toBe('Data Engineer & Data Analyst')
    expect(profile.facts.map((f) => [f.label, f.value])).toEqual([
      ['Current role', 'Senior BI Engineer'],
      ['Experience', '6+ years'],
      ['Engineering stack', 'Databricks & SQL & PySpark'],
      ['BI stack', 'Power BI & Tableau'],
    ])
    expect(profile.socials.map((s) => s.label)).toEqual(['Email', 'LinkedIn', 'GitHub', 'Tableau Public'])
    expect(profile.socials[0].href).toBe('mailto:gundlarishikesh@gmail.com')
    expect(sectionCopy.education).toEqual({ kicker: 'Education', title: 'Where I studied' })
    expect(sectionCopy.contact).toBeUndefined()
  })
  test('every certification splits into a label and a short name that rebuild the title', () => {
    for (const c of certifications) {
      expect(c.title.endsWith(c.shortName), c.title).toBe(true)
      expect(['databricks', 'tableau', 'power-bi', 'azure']).toContain(c.brand)
    }
    expect(certifications.filter((c) => c.featured).map((c) => c.shortName)).toEqual([
      'Data Engineer Associate',
      'Data Analyst Associate',
    ])
    expect(certifications[0].badgeImage).toBe('/logos/databricks.svg')
  })
  test('every job lists its skills', () => {
    expect(experience.map((j) => j.skills)).toEqual([
      ['Databricks', 'PySpark', 'SQL', 'Unity Catalog', 'Power BI', 'Tableau', 'Genie Agents'],
      ['Tableau', 'Tableau Prep', 'Power BI', 'DAX', 'Power Query', 'SQL'],
      ['Tableau', 'Tableau Prep', 'Alteryx', 'SQL'],
      ['SQL', 'A/B Testing', 'KPI Reporting', 'Ad Monetization'],
    ])
  })
  test('degree matches the certificate and email matches the resume', () => {
    expect(education[1].field).toBe('Electronics and Telecommunication Engineering')
    expect(profile.email).toBe('gundlarishikesh@gmail.com')
  })
})
