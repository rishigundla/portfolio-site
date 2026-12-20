import { describe, expect, test } from 'vitest'
import fs from 'node:fs'
import { allPaths, getRoute, headFor, redirectTarget } from './routes'
import { projects } from '../data/projects'
import { findCopyViolations } from './copyRules'

const dbSlug = projects.find((p) => p.category === 'databricks').slug

describe('address table', () => {
  test('lists every page, tab and project address', () => {
    expect(allPaths()).toHaveLength(10 + projects.length)
  })
  test('ignores a trailing slash', () => {
    expect(getRoute('/skills/')).toEqual(getRoute('/skills'))
  })
  test('ignores capitals and returns the canonical path', () => {
    expect(getRoute('/Projects/Databricks').path).toBe('/projects/databricks')
  })
  test('resolves a project address', () => {
    const r = getRoute(`/projects/databricks/${dbSlug}`)
    expect(r.kind).toBe('project')
    expect(r.project.slug).toBe(dbSlug)
    expect(r.category).toBe('databricks')
  })
  test('rejects a real slug under the wrong category', () => {
    expect(getRoute(`/projects/sql/${dbSlug}`)).toBeNull()
  })
  test('rejects unknown addresses', () => {
    expect(getRoute('/projects/databricks/nope')).toBeNull()
    expect(getRoute('/projects/nope')).toBeNull()
    expect(getRoute('/nope')).toBeNull()
  })
  test('every page has a unique title and a short, rule following description', () => {
    const routes = allPaths().map(getRoute)
    expect(new Set(routes.map((r) => r.title)).size).toBe(routes.length)
    for (const r of routes) {
      expect(r.title).not.toMatch(/[&<>"]/)
      expect(r.description.length).toBeLessThanOrEqual(160)
      expect(findCopyViolations(`${r.title} ${r.description} ${r.intro ?? ''}`), r.path).toEqual([])
    }
  })
})

describe('headFor', () => {
  test('writes the canonical address', () => {
    expect(headFor(getRoute('/skills'))).toContain(
      '<link rel="canonical" href="https://rishikeshgundla.vercel.app/skills">',
    )
  })
  test('marks the not found page noindex', () => {
    expect(headFor(null)).toContain('noindex')
    expect(headFor(null)).toContain('<title>Page not found | Rishikesh Gundla</title>')
  })
})

describe('redirectTarget', () => {
  test('sends a capitalised address to its canonical path, keeping search and hash', () => {
    expect(redirectTarget('/Projects/Databricks', '?a=1', '#x')).toBe('/projects/databricks?a=1#x')
  })
  test('leaves canonical and unknown addresses alone', () => {
    expect(redirectTarget('/skills', '', '')).toBeNull()
    expect(redirectTarget('/', '', '')).toBeNull()
    expect(redirectTarget('/nope', '', '')).toBeNull()
  })
  test('swaps contact for education', () => {
    expect(getRoute('/contact')).toBeNull()
    expect(getRoute('/education')).toMatchObject({ kind: 'education', title: 'Education | Rishikesh Gundla' })
    expect(getRoute('/certifications').title).toBe('Certifications | Rishikesh Gundla')
    expect(allPaths()).toContain('/education')
    expect(allPaths()).not.toContain('/contact')
  })
  test('Vercel sends old contact links home and no longer redirects education', () => {
    const { redirects } = JSON.parse(fs.readFileSync('vercel.json', 'utf8'))
    expect(redirects).toContainEqual({ source: '/contact', destination: '/', permanent: false })
    expect(redirects.find((r) => r.source === '/education')).toBeUndefined()
  })
})
