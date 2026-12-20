// @vitest-environment node
import { describe, expect, test } from 'vitest'
import { render } from './entry-server'
import { allPaths, getRoute } from './site/routes'
import { projects } from './data/projects'

const dbSlug = projects.find((p) => p.category === 'databricks').slug

describe('server render', () => {
  test('renders every address with its own title', () => {
    for (const path of allPaths()) {
      const out = render(path)
      expect(out.status, path).toBe(200)
      expect(out.head, path).toContain(`<title>${getRoute(path).title}</title>`)
      expect(out.html.length, path).toBeGreaterThan(0)
    }
  })
  test('renders the whole page for a section address', () => {
    const { html } = render('/skills')
    expect(html).toContain('id="experience"')
    expect(html).toContain('id="skills"')
    expect(html).toContain('id="education"')
    expect(html).not.toContain('id="contact"')
  })
  test('returns 404 for a slug in the wrong category', () => {
    expect(render(`/projects/sql/${dbSlug}`).status).toBe(404)
  })
  test('returns 404 with the not found page for an unknown slug', () => {
    const out = render('/projects/databricks/nope')
    expect(out.status).toBe(404)
    expect(out.html).toContain('Page not found')
  })
})
