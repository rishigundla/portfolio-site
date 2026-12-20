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
  for (const b of profile.badges) out.push(b.title, b.sub)
  for (const f of profile.facts) out.push(f.label, f.value)
  for (const s of Object.values(sectionCopy)) out.push(...Object.values(s))
  for (const job of experience) for (const role of job.roles) out.push(role.title, ...role.bullets)
  for (const c of skills.core) out.push(c.use)
  for (const p of projects) out.push(p.title, p.description, p.problem, p.approach, p.impact)
  for (const c of certifications) out.push(c.title)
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
  test('hero has two badges and four facts', () => {
    expect(profile.badges).toHaveLength(2)
    expect(profile.facts).toHaveLength(4)
    expect(sectionCopy.experience.title).toBeTruthy()
  })
  test('degree matches the certificate and email matches the resume', () => {
    expect(education[1].field).toBe('Electronics and Telecommunication Engineering')
    expect(profile.email).toBe('gundlarishikesh@gmail.com')
  })
})
