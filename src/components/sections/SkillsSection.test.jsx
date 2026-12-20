import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import SkillsSection from './SkillsSection'
import { skills } from '../../data/skills'

afterEach(cleanup)

function renderPage() {
  render(<MemoryRouter><SkillsSection /></MemoryRouter>)
}

describe('SkillsSection', () => {
  test('shows the section heading', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 2, name: 'From the pipeline to the dashboard' })).toBeInTheDocument()
  })
  test('shows the core stack as a chart, one row per tool in order', () => {
    renderPage()
    const core = screen.getByRole('region', { name: 'Core stack' })
    const rows = within(core).getAllByRole('listitem')
    expect(rows.map((r) => within(r).getByRole('heading', { level: 3 }).textContent)).toEqual(
      skills.core.map((t) => t.name),
    )
    for (const [i, tool] of skills.core.entries()) {
      const years = parseInt(tool.years, 10)
      expect(within(rows[i]).getByText(`${years}+ years`)).toBeInTheDocument()
      expect(within(rows[i]).getByText(tool.use)).toBeInTheDocument()
      const bar = rows[i].querySelector('[data-bar]')
      expect(bar.style.width).toBe(`${Math.round((years / 6) * 78 * 10) / 10}%`)
    }
    expect(rows[2].querySelector('[data-bar]').style.width).toBe('78%')
    expect(rows[0].querySelector('[data-bar]').style.width).toBe('26%')
  })
  test('lists every resume skill in one row per area', () => {
    renderPage()
    const all = screen.getByRole('region', { name: 'All skills by area' })
    const groups = within(all).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(groups).toEqual(skills.groups.map((g) => g.name))
    const counts = [...all.querySelectorAll('h3 + span')].map((el) => el.textContent)
    expect(counts).toEqual(skills.groups.map((g) => `${g.items.length} skills`))
    const chips = within(all).getAllByRole('listitem')
    expect(chips).toHaveLength(48)
    const core = skills.core.map((t) => t.name)
    for (const chip of chips) {
      if (core.includes(chip.textContent)) expect(chip).toHaveClass('bg-accent')
      else expect(chip).not.toHaveClass('bg-accent')
    }
  })
})
