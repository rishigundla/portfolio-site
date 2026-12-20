import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import HomePage from './HomePage'
import { getRoute } from '../../site/routes'
import { profile } from '../../data/profile'
import { certifications } from '../../data/certifications'

afterEach(cleanup)

function renderHome() {
  render(<MemoryRouter><HomePage route={getRoute('/')} /></MemoryRouter>)
}

describe('HomePage', () => {
  test('shows name, role and lead line', () => {
    renderHome()
    expect(screen.getByRole('heading', { level: 1, name: 'Rishikesh Gundla' })).toBeInTheDocument()
    expect(screen.getByText('Senior Business Intelligence Engineer at Nutanix')).toBeInTheDocument()
    expect(screen.getByText('I build the pipeline, the data model, and the dashboard.')).toBeInTheDocument()
  })
  test('offers the four actions', () => {
    renderHome()
    expect(screen.getByRole('link', { name: 'View projects' })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', 'mailto:gundlarishikesh@gmail.com')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', profile.linkedin)
  })
  test('links each certification chip to its credential page', () => {
    renderHome()
    const chips = screen.getAllByRole('link', { name: /Associate|Specialist|Fundamentals/ })
    expect(chips.map((a) => a.getAttribute('href'))).toEqual(certifications.map((c) => c.verifyLink))
  })
  test('shows the experience and recognition tiles', () => {
    renderHome()
    expect(screen.getByText('6+ years')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Tableau Viz of the Day/ })).toHaveAttribute('href', profile.tableauPublic)
  })
})
