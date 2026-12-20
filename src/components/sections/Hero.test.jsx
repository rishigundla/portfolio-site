import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Hero from './Hero'
import { profile } from '../../data/profile'

afterEach(cleanup)

function renderHero() {
  render(<MemoryRouter><Hero /></MemoryRouter>)
}

describe('Hero', () => {
  test('shows the headline with the teal phrase', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('I build the pipeline, the data model, and the dashboard.')
    expect(screen.getByText('and the dashboard.')).toHaveClass('text-accent')
  })
  test('shows the role badge, the lead and the photo', () => {
    renderHero()
    expect(screen.getByText('Senior Business Intelligence Engineer at Nutanix')).toBeInTheDocument()
    expect(screen.getByText(profile.heroLead)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: profile.name })).toBeInTheDocument()
  })
  test('offers the four actions', () => {
    renderHero()
    expect(screen.getByRole('link', { name: /View projects/ })).toHaveAttribute('href', '/projects')
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', 'mailto:gundlarishikesh@gmail.com')
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', profile.linkedin)
  })
  test('shows both badges and all four facts', () => {
    renderHero()
    for (const b of profile.badges) {
      expect(screen.getAllByText(b.title).length).toBeGreaterThan(0)
      expect(screen.getAllByText(b.sub).length).toBeGreaterThan(0)
    }
    for (const f of profile.facts) {
      expect(screen.getByText(f.label)).toBeInTheDocument()
      expect(screen.getByText(f.value)).toBeInTheDocument()
    }
  })
})
