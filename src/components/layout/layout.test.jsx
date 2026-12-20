import { afterEach, describe, expect, test, vi } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import App from '../../App'
import TopBar from './TopBar'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('TopBar', () => {
  test('shows Overview and the five section links in a floating pill, with no name and no Resume button', () => {
    render(<MemoryRouter><TopBar /></MemoryRouter>)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    const links = nav.querySelectorAll('a')
    expect([...links].map((a) => a.textContent)).toEqual([
      'Overview',
      'Experience',
      'Projects',
      'Skills',
      'Certifications',
      'Education',
    ])
    expect(links[0]).toHaveAttribute('href', '/')
    expect(screen.queryByRole('link', { name: 'Rishikesh Gundla' })).toBeNull()
    expect(screen.queryByRole('link', { name: 'Resume' })).toBeNull()
    expect(nav).toHaveClass('rounded-full', 'backdrop-blur-md', 'overflow-x-auto')
  })
  test('stays on screen while scrolling', () => {
    render(<MemoryRouter><TopBar /></MemoryRouter>)
    expect(screen.getByRole('banner')).toHaveClass('fixed', 'top-0')
  })
  test('the current section is a teal pill', () => {
    render(<MemoryRouter><TopBar active="skills" /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Skills' })).toHaveClass('bg-accent', 'text-white')
    expect(screen.getByRole('link', { name: 'Overview' })).not.toHaveClass('bg-accent')
  })
  test('on a narrow screen the current link scrolls into view inside the pill', () => {
    const { rerender } = render(<MemoryRouter><TopBar active="overview" /></MemoryRouter>)
    const nav = screen.getByRole('navigation', { name: 'Main' })
    Object.defineProperty(nav, 'scrollWidth', { value: 600, configurable: true })
    Object.defineProperty(nav, 'clientWidth', { value: 340, configurable: true })
    nav.scrollTo = vi.fn()
    rerender(<MemoryRouter><TopBar active="education" /></MemoryRouter>)
    expect(nav.scrollTo).toHaveBeenCalled()
  })
})

describe('App routing', () => {
  test('shows the not found page for an unknown address', () => {
    render(<MemoryRouter initialEntries={['/nope']}><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Go to the home page' })).toHaveAttribute('href', '/')
  })
  test('shows the not found page for a slug in the wrong category', () => {
    render(<MemoryRouter initialEntries={['/projects/sql/nyc-taxi-analytics-pipeline']}><App /></MemoryRouter>)
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
  })
})
