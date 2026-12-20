import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import ExperienceSection from './ExperienceSection'
import { profile } from '../../data/profile'
import { experience } from '../../data/experience'

afterEach(cleanup)

function renderPage() {
  render(<MemoryRouter><ExperienceSection /></MemoryRouter>)
}
const panelFor = (company) => screen.getByRole('article', { name: company })

describe('ExperienceSection', () => {
  test('shows the heading and the core strength line', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 2, name: 'Where I have worked' })).toBeInTheDocument()
    expect(screen.getByText(profile.summary[2])).toBeInTheDocument()
  })
  test('every job shows its skills row', () => {
    renderPage()
    for (const job of experience) {
      const list = within(panelFor(job.company)).getByRole('list', { name: `${job.company} skills` })
      expect(within(list).getAllByRole('listitem').map((li) => li.textContent)).toEqual(job.skills)
    }
  })
  test('lists companies newest first', () => {
    renderPage()
    const names = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    expect(names).toEqual(['Nutanix', 'phData', 'ScatterPie Analytics', 'Media.net'])
  })
  test('shows all 11 Nutanix bullets without a Show all control', () => {
    renderPage()
    const nutanix = panelFor('Nutanix')
    expect(within(nutanix).getAllByRole('listitem').filter((li) => li.closest('ul[data-bullets]'))).toHaveLength(11)
    expect(within(nutanix).queryByRole('button', { name: /Show all/ })).toBeNull()
  })
  test('shows two phData bullets and expands in place', async () => {
    renderPage()
    const phdata = panelFor('phData')
    const bullets = () => within(phdata).getAllByRole('listitem').filter((li) => li.closest('ul[data-bullets]'))
    expect(bullets()).toHaveLength(2)
    await userEvent.click(within(phdata).getByRole('button', { name: 'Show all 4 points' }))
    expect(bullets()).toHaveLength(4)
    expect(within(phdata).getByRole('button', { name: 'Show fewer' })).toHaveAttribute('aria-expanded', 'true')
  })
  test('shows ScatterPie as one panel with two roles', () => {
    renderPage()
    const sp = panelFor('ScatterPie Analytics')
    expect(within(sp).getByText('Data Analyst')).toBeInTheDocument()
    expect(within(sp).getByText('Junior Data Analyst')).toBeInTheDocument()
    expect(within(sp).getAllByRole('button', { name: /Show all/ })).toHaveLength(1)
  })
})
