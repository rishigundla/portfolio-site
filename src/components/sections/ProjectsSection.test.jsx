import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation } from 'react-router'
import App from '../../App'
import ProjectCard from './projects/ProjectCard'
import ProjectLinkButton from './projects/ProjectLinkButton'
import { projects } from '../../data/projects'
import { logoFor, thumbFor } from '../../site/logos'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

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
const cards = () => within(document.getElementById('projects') ?? document.body).getAllByRole('article')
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
    await userEvent.click(screen.getByRole('tab', { name: /^SQL/ }))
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
  test('the GitHub button opens the project link without opening the popup', async () => {
    renderAt('/projects/databricks')
    const card = cards()[0]
    const link = within(card).getByRole('link', { name: 'GitHub ↗' })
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

describe('ProjectsPage from the All tab', () => {
  test('keeps the All grid behind the popup and returns to All on close', async () => {
    renderAt('/projects')
    await userEvent.click(screen.getByRole('button', { name: `View details of ${project.title}` }))
    expect(path()).toBe(popupPath)
    expect(screen.getByRole('tab', { name: /All/ })).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{Escape}')
    expect(path()).toBe('/projects')
    expect(cards()).toHaveLength(projects.length)
  })
})

describe('ProjectModal focus', () => {
  test('returns focus to the card that opened it', async () => {
    renderAt('/projects/databricks')
    const opener = screen.getByRole('button', { name: `View details of ${project.title}` })
    await userEvent.click(opener)
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    await userEvent.keyboard('{Escape}')
    expect(screen.getByRole('button', { name: `View details of ${project.title}` })).toHaveFocus()
  })
  test('keeps Tab inside the dialog', async () => {
    renderAt(popupPath)
    const dialog = screen.getByRole('dialog')
    const close = within(dialog).getByRole('button', { name: 'Close' })
    const last = within(dialog).getByRole('link', { name: 'GitHub ↗' })
    last.focus()
    await userEvent.tab()
    expect(close).toHaveFocus()
    await userEvent.tab({ shift: true })
    expect(last).toHaveFocus()
  })
})

describe('ProjectCard image that failed before hydration', () => {
  test('shows the fallback when the image is already broken on mount', () => {
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true)
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(0)
    render(<ProjectCard project={project} onOpen={() => {}} />)
    expect(screen.getByTestId('thumb-fallback')).toBeInTheDocument()
  })
})

describe('ProjectsSection on the one page', () => {
  test('keeps the chosen tab after moving to another section', async () => {
    renderAt('/projects')
    await userEvent.click(screen.getByRole('tab', { name: /^SQL/ }))
    const skills = screen.getByRole('navigation', { name: 'Main' }).querySelector('a[href="/skills"]')
    await userEvent.click(skills)
    expect(path()).toBe('/skills')
    expect(screen.getByRole('tab', { name: /SQL/ })).toHaveAttribute('aria-selected', 'true')
  })
  test('shows the heading and the intro for the active tab', () => {
    renderAt('/projects/sql')
    expect(screen.getByRole('heading', { level: 2, name: 'Things I have built' })).toBeInTheDocument()
    expect(screen.getByText(/Real world SQL analysis projects with exploratory data analysis/)).toBeInTheDocument()
  })
})

describe('ProjectLinkButton', () => {
  const powerBi = projects.find((p) => p.category === 'power-bi')
  test('the popup button names its destination like the card', () => {
    renderAt(popupPath)
    const dialog = screen.getByRole('dialog')
    expect(within(dialog).getByRole('link', { name: 'GitHub ↗' })).toHaveAttribute('href', project.projectLink)
    expect(within(dialog).queryByText(/View Project/)).toBeNull()
  })
  test('dashboards open as Live dashboard', () => {
    renderAt(`/projects/power-bi/${powerBi.slug}`)
    expect(within(screen.getByRole('dialog')).getByRole('link', { name: 'Live dashboard ↗' })).toHaveAttribute('href', powerBi.projectLink)
  })
  test('shows Coming soon without a link', () => {
    render(<ProjectLinkButton />)
    expect(screen.queryByRole('link')).toBeNull()
    expect(screen.getByText('Coming soon')).toBeInTheDocument()
  })
  test('other hosts open as View project with an icon that follows the text color', () => {
    render(<ProjectLinkButton url="https://example.com/x" />)
    const link = screen.getByRole('link', { name: 'View project ↗' })
    expect(link.querySelector('svg')).not.toBeNull()
  })
  test('the hover stays light so the icon and text stay readable', () => {
    render(<ProjectLinkButton url={project.projectLink} />)
    const link = screen.getByRole('link', { name: 'GitHub ↗' })
    expect(link).toHaveClass('hover:bg-tint', 'hover:border-accent', 'hover:text-accentDark')
    expect(link.className).not.toMatch(/hover:bg-(ink|accent)\b/)
    expect(link.querySelector('img')).toHaveAttribute('alt', '')
  })
})

describe('v3 tabs and cards', () => {
  test('every tab shows its project count from the data', () => {
    renderAt('/projects')
    const count = (cat) => projects.filter((p) => p.category === cat).length
    expect(screen.getByRole('tab', { name: /All/ })).toHaveTextContent(`All${projects.length}`)
    expect(screen.getByRole('tab', { name: /Databricks/ })).toHaveTextContent(`Databricks${count('databricks')}`)
    expect(screen.getByRole('tab', { name: /^SQL/ })).toHaveTextContent(`SQL${count('sql')}`)
    expect(screen.getByRole('tab', { name: /Power BI/ })).toHaveTextContent(`Power BI${count('power-bi')}`)
    expect(screen.getByRole('tab', { name: /Tableau/ })).toHaveTextContent(`Tableau${count('tableau')}`)
  })
  test('tabs stay on one line and scroll sideways on small screens', () => {
    renderAt('/projects')
    const row = screen.getByRole('tablist')
    expect(row).toHaveClass('overflow-x-auto')
    for (const t of screen.getAllByRole('tab')) expect(t).toHaveClass('whitespace-nowrap')
  })
  test('the active tab has the accent underline', () => {
    renderAt('/projects/sql')
    expect(screen.getByRole('tab', { name: /^SQL/ })).toHaveClass('border-accent')
    expect(screen.getByRole('tab', { name: /All/ })).toHaveClass('border-transparent')
  })
  test('cards use the small committed thumbnail', () => {
    renderAt('/projects/databricks')
    expect(within(cards()[0]).getByRole('img')).toHaveAttribute('src', thumbFor(project))
  })
  test('tags sit right under the title, before the description', () => {
    renderAt('/projects/databricks')
    const card = cards()[0]
    const title = within(card).getByRole('heading', { level: 3 })
    const tags = within(card).getByRole('list', { name: 'Tools' })
    const desc = within(card).getByText(project.description)
    expect(title.compareDocumentPosition(tags) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    expect(tags.compareDocumentPosition(desc) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
    const items = within(tags).getAllByRole('listitem')
    expect(items.map((li) => li.textContent)).toEqual(project.tags)
    for (const li of items) expect(li.querySelector('img')).toHaveAttribute('alt', '')
    expect(li0src(items)).toBe(logoFor(project.tags[0]))
  })
  test('the SQL tag uses the database symbol', () => {
    renderAt('/projects/sql')
    const tags = within(cards()[0]).getByRole('list', { name: 'Tools' })
    const sql = within(tags).getByText('SQL').closest('li')
    expect(sql.querySelector('svg')).not.toBeNull()
    expect(sql.querySelector('img')).toBeNull()
  })
  test('hovering or focusing a card shows the grey tint with View details', () => {
    renderAt('/projects/databricks')
    const card = cards()[0]
    expect(card).toHaveClass('group')
    const overlay = within(card).getByTestId('thumb-overlay')
    expect(overlay).toHaveTextContent('View details')
    expect(overlay).toHaveClass('opacity-0', 'group-hover:opacity-100', 'group-focus-within:opacity-100')
  })
})

function li0src(items) {
  return items[0].querySelector('img').getAttribute('src')
}
