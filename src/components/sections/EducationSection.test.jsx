import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import EducationSection from './EducationSection'
import { education } from '../../data/education'

afterEach(cleanup)

describe('EducationSection', () => {
  test('shows the heading and both schools with degree, field and period', () => {
    render(<MemoryRouter><EducationSection /></MemoryRouter>)
    expect(document.getElementById('education')).not.toBeNull()
    expect(screen.getByRole('heading', { level: 2, name: 'Where I studied' })).toBeInTheDocument()
    for (const e of education) {
      expect(screen.getByRole('heading', { level: 3, name: e.institution })).toBeInTheDocument()
      expect(screen.getByText(e.degree)).toBeInTheDocument()
      expect(screen.getByText(e.field)).toBeInTheDocument()
      expect(screen.getByText(e.period)).toBeInTheDocument()
    }
  })
  test('shows a full name only when it differs from the short name', () => {
    render(<MemoryRouter><EducationSection /></MemoryRouter>)
    expect(screen.getAllByText('International Institute of Information Technology Bangalore')).toHaveLength(1)
    expect(screen.getAllByText('Atharva College of Engineering')).toHaveLength(1)
  })
})
