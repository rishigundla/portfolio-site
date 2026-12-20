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
  test('shows the core stack tiles in order with years and use line', () => {
    renderPage()
    const core = screen.getByRole('region', { name: 'Core stack' })
    const names = within(core).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(names).toEqual(['Databricks', 'PySpark', 'SQL', 'Tableau', 'Power BI'])
    expect(within(core).getByText('6+ yrs')).toBeInTheDocument()
    expect(within(core).getByText('Star schemas, Gold fact and dimension tables, and SCD Type 2 history.')).toBeInTheDocument()
  })
  test('lists every resume skill under its group', () => {
    renderPage()
    const all = screen.getByRole('region', { name: 'All skills by area' })
    const groups = within(all).getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(groups).toEqual(skills.groups.map((g) => g.name))
    expect(within(all).getAllByRole('listitem')).toHaveLength(48)
  })
})
