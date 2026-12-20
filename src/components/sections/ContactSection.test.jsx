import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ContactSection from './ContactSection'
import { profile } from '../../data/profile'

afterEach(cleanup)

describe('ContactSection', () => {
  test('links email, profiles and the resume', () => {
    render(<MemoryRouter><ContactSection /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'Get in touch' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'gundlarishikesh@gmail.com' })).toHaveAttribute('href', 'mailto:gundlarishikesh@gmail.com')
    expect(screen.getByRole('link', { name: 'Email me' })).toHaveAttribute('href', 'mailto:gundlarishikesh@gmail.com')
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', profile.linkedin)
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', profile.github)
    expect(screen.getByRole('link', { name: /Tableau Public/ })).toHaveAttribute('href', profile.tableauPublic)
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
  })
})
