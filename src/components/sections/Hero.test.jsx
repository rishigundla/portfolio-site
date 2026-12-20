import fs from 'node:fs'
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
  test('shows the approved headline with the teal part', () => {
    renderHero()
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'Data Engineering and Analytics, built end to end from raw data to trusted insights',
    )
    expect(screen.getByText('built end to end from raw data to trusted insights')).toHaveClass('text-accent')
  })
  test('shows the role badge, the lead and the photo', () => {
    renderHero()
    expect(screen.getByText('Senior Business Intelligence Engineer at Nutanix')).toBeInTheDocument()
    expect(screen.getByText(profile.heroLead)).toBeInTheDocument()
    expect(screen.getByRole('img', { name: profile.name })).toBeInTheDocument()
  })
  test('offers the two pill buttons', () => {
    renderHero()
    const view = screen.getByRole('link', { name: 'View projects' })
    expect(view).toHaveAttribute('href', '/projects')
    expect(view).toHaveClass('rounded-full')
    const resume = screen.getByRole('link', { name: 'Download resume' })
    expect(resume).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
    expect(resume).toHaveClass('rounded-full')
    expect(screen.queryByRole('link', { name: 'Email me' })).toBeNull()
  })
  test('offers four logo links with names', () => {
    renderHero()
    for (const s of profile.socials) {
      const link = screen.getByRole('link', { name: s.label })
      expect(link).toHaveAttribute('href', s.href)
      expect(link).toHaveAttribute('title', s.label)
      expect(link.querySelector('img')).toHaveAttribute('src', s.logo)
      expect(link.querySelector('img')).toHaveAttribute('alt', '')
    }
  })
  test('shows four badges with logos and the four facts', () => {
    renderHero()
    for (const b of profile.badges) {
      expect(screen.getAllByText(b.title).length).toBeGreaterThan(0)
      expect(screen.getAllByText(b.sub).length).toBeGreaterThan(0)
    }
    expect(document.querySelectorAll('[data-badge] img[alt=""]')).toHaveLength(4)
    for (const f of profile.facts) expect(screen.getByText(f.label)).toBeInTheDocument()
    // The two stacks never wrap. The short facts may wrap, so a 375 px phone
    // never pushes "Senior BI Engineer" past its half width card.
    expect(screen.getByText('Databricks & SQL & PySpark')).toHaveClass('whitespace-nowrap')
    expect(screen.getByText('Power BI & Tableau')).toHaveClass('whitespace-nowrap')
    expect(screen.getByText('Senior BI Engineer')).not.toHaveClass('whitespace-nowrap')
    expect(screen.getByText('6+ years')).not.toHaveClass('whitespace-nowrap')
  })
  test('no component uses the old container width', () => {
    const files = fs.readdirSync('src/components', { recursive: true }).filter((f) => f.endsWith('.jsx') && !f.includes('test'))
    for (const f of files) expect(fs.readFileSync(`src/components/${f}`, 'utf8'), f).not.toContain('max-w-[1140px]')
  })
})
