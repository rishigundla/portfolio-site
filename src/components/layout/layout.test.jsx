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
  test('keeps the name and shows Overview before the five section links, with no Resume button', () => {
    render(<MemoryRouter><TopBar /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Rishikesh Gundla' })).toHaveAttribute('href', '/')
    const links = screen.getByRole('navigation', { name: 'Main' }).querySelectorAll('a')
    expect([...links].map((a) => a.textContent)).toEqual([
      'Overview',
      'Experience',
      'Projects',
      'Skills',
      'Certifications',
      'Education',
    ])
    expect(links[0]).toHaveAttribute('href', '/')
    expect(screen.queryByRole('link', { name: 'Resume' })).toBeNull()
  })
  test('marks Overview while the home section is in view', () => {
    render(<MemoryRouter><TopBar active="overview" /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'location')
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
