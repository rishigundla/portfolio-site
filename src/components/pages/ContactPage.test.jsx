import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import ContactPage from './ContactPage'
import { getRoute } from '../../site/routes'
import { profile } from '../../data/profile'

afterEach(cleanup)

describe('ContactPage', () => {
  test('links email, profiles and the resume', () => {
    render(<MemoryRouter><ContactPage route={getRoute('/contact')} /></MemoryRouter>)
    expect(screen.getByRole('link', { name: /Email/ })).toHaveAttribute('href', 'mailto:gundlarishikesh@gmail.com')
    expect(screen.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', profile.linkedin)
    expect(screen.getByRole('link', { name: /GitHub/ })).toHaveAttribute('href', profile.github)
    expect(screen.getByRole('link', { name: /Tableau Public/ })).toHaveAttribute('href', profile.tableauPublic)
    expect(screen.getByRole('link', { name: 'Download resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
  })
})
