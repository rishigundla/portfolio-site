import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useLocation, useNavigationType } from 'react-router'
import App from '../App'
import SectionHeader from './layout/SectionHeader'
import TopBar from './layout/TopBar'

let scrolls
beforeEach(() => {
  scrolls = []
  Element.prototype.scrollIntoView = vi.fn(function (opts) {
    scrolls.push({ id: this.id, opts })
  })
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  delete window.matchMedia
})

function Probe() {
  const { pathname } = useLocation()
  const type = useNavigationType()
  return <output data-testid="probe" data-type={type}>{pathname}</output>
}
function renderAt(path) {
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
      <Probe />
    </MemoryRouter>,
  )
}
const probe = () => screen.getByTestId('probe')
const topLink = (name) => screen.getByRole('navigation', { name: 'Main' }).querySelector(`a[href="/${name.toLowerCase()}"]`)

describe('one page', () => {
  test('renders every section and lands on the addressed one', () => {
    renderAt('/skills')
    for (const id of ['experience', 'projects', 'skills', 'certifications', 'contact']) {
      expect(document.getElementById(id), id).not.toBeNull()
    }
    expect(scrolls).toEqual([{ id: 'skills', opts: { behavior: 'instant', block: 'start' } }])
  })
  test('waits for the web font before landing, so the font cannot push the section down', async () => {
    let release
    Object.defineProperty(document, 'fonts', { value: { ready: new Promise((r) => { release = r }) }, configurable: true })
    renderAt('/skills')
    expect(scrolls).toEqual([])
    release()
    await waitFor(() => expect(scrolls.map((s) => s.id)).toEqual(['skills']))
    delete document.fonts
  })
  test('stays at the top for the home address', () => {
    renderAt('/')
    expect(scrolls).toEqual([])
  })
  test('lands on the education anchor', () => {
    renderAt('/certifications#education')
    expect(scrolls.map((s) => s.id)).toEqual(['education'])
  })
})

describe('top bar navigation', () => {
  test('scrolls smoothly and replaces the address', async () => {
    renderAt('/')
    await userEvent.click(topLink('Skills'))
    expect(scrolls.at(-1)).toEqual({ id: 'skills', opts: { behavior: 'smooth', block: 'start' } })
    expect(probe()).toHaveTextContent('/skills')
    expect(probe()).toHaveAttribute('data-type', 'REPLACE')
  })
  test('scrolls instantly when the visitor asks for reduced motion', async () => {
    window.matchMedia = vi.fn().mockImplementation((q) => ({ matches: q.includes('reduce'), media: q }))
    renderAt('/')
    await userEvent.click(topLink('Skills'))
    expect(scrolls.at(-1).opts.behavior).toBe('instant')
  })
  test('opens the one page at the section from the not found page', async () => {
    renderAt('/nope')
    await userEvent.click(topLink('Skills'))
    expect(probe()).toHaveTextContent('/skills')
    expect(document.getElementById('skills')).not.toBeNull()
  })
  test('the name link scrolls to the top and replaces the address', async () => {
    const spy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
    renderAt('/skills')
    await userEvent.click(screen.getByRole('link', { name: 'Rishikesh Gundla' }))
    expect(spy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })
    expect(probe()).toHaveTextContent('/')
    expect(probe()).toHaveAttribute('data-type', 'REPLACE')
  })
  test('the Projects link returns to the chosen tab', async () => {
    renderAt('/projects')
    await userEvent.click(screen.getByRole('tab', { name: 'SQL' }))
    await userEvent.click(topLink('Skills'))
    const projectsLink = screen.getByRole('navigation', { name: 'Main' }).querySelector('a[href="/projects/sql"]')
    expect(projectsLink).not.toBeNull()
    await userEvent.click(projectsLink)
    expect(probe()).toHaveTextContent('/projects/sql')
    expect(screen.getByRole('tab', { name: /SQL/ })).toHaveAttribute('aria-selected', 'true')
  })
  test('marks the section in view', () => {
    render(<MemoryRouter><TopBar active="projects" /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Projects' })).toHaveAttribute('aria-current', 'location')
    expect(screen.getByRole('link', { name: 'Skills' })).not.toHaveAttribute('aria-current')
  })
})

describe('section header', () => {
  test('copies the section address', async () => {
    const writeText = vi.fn().mockResolvedValue()
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true })
    render(<MemoryRouter><SectionHeader id="skills" kicker="Skills" title="From the pipeline to the dashboard" path="/skills" /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'From the pipeline to the dashboard' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/skills`)
  })
})
