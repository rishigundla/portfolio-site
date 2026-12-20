import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import App from '../../App'
import { projects } from '../../data/projects'

afterEach(cleanup)

function Probe() {
  return <output data-testid="path">{useLocation().pathname}</output>
}
function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <Probe />
    </MemoryRouter>,
  )
}
const path = () => screen.getByTestId('path').textContent
const cards = () => screen.getAllByRole('article')
const project = projects.find((p) => p.category === 'databricks')
const popupPath = `/projects/databricks/${project.slug}`

describe('ProjectsPage tabs', () => {
  test('selects the tab from the address', () => {
    renderAt('/projects/databricks')
    expect(screen.getByRole('tab', { name: /Databricks/ })).toHaveAttribute('aria-selected', 'true')
    expect(cards()).toHaveLength(11)
  })
  test('shows every project on the All tab', () => {
    renderAt('/projects')
    expect(screen.getByRole('tab', { name: /All/ })).toHaveAttribute('aria-selected', 'true')
    expect(cards()).toHaveLength(projects.length)
  })
  test('changes the address when a tab is clicked', async () => {
    renderAt('/projects')
    await userEvent.click(screen.getByRole('tab', { name: 'SQL' }))
    expect(path()).toBe('/projects/sql')
  })
})

describe('ProjectsPage popup', () => {
  test('opens from the address', () => {
    renderAt(popupPath)
    const dialog = screen.getByRole('dialog', { name: project.title })
    for (const h of ['Problem', 'Approach', 'Impact']) {
      expect(within(dialog).getByRole('heading', { name: h })).toBeInTheDocument()
    }
  })
  test('opens when a card is clicked', async () => {
    renderAt('/projects/databricks')
    await userEvent.click(screen.getByRole('button', { name: `View details of ${project.title}` }))
    expect(path()).toBe(popupPath)
  })
  test('closes with Escape and keeps the grid', async () => {
    renderAt(popupPath)
    await userEvent.keyboard('{Escape}')
    expect(path()).toBe('/projects/databricks')
    expect(screen.queryByRole('dialog')).toBeNull()
    expect(cards()).toHaveLength(11)
  })
  test('closes with the close button', async () => {
    renderAt(popupPath)
    await userEvent.click(screen.getByRole('button', { name: 'Close' }))
    expect(path()).toBe('/projects/databricks')
  })
  test('closes with a click on the backdrop', async () => {
    renderAt(popupPath)
    await userEvent.click(screen.getByTestId('modal-backdrop'))
    expect(path()).toBe('/projects/databricks')
  })
  test('View Project opens the project link without opening the popup', async () => {
    renderAt('/projects/databricks')
    const card = cards()[0]
    const link = within(card).getByRole('link', { name: /View Project/ })
    expect(link).toHaveAttribute('href', project.projectLink)
    await userEvent.click(link)
    expect(path()).toBe('/projects/databricks')
  })
})

describe('ProjectCard thumbnail', () => {
  test('shows the fallback block when the image fails', () => {
    renderAt('/projects/databricks')
    const card = cards()[0]
    fireEvent.error(within(card).getByRole('img'))
    expect(within(card).queryByRole('img')).toBeNull()
    expect(within(card).getByTestId('thumb-fallback')).toBeInTheDocument()
  })
})
