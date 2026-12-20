import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import CertificationsSection from './CertificationsSection'
import { certifications } from '../../data/certifications'

afterEach(cleanup)

describe('CertificationsSection', () => {
  test('shows the heading and a monogram per certification', () => {
    render(<MemoryRouter><CertificationsSection /></MemoryRouter>)
    expect(screen.getByRole('heading', { level: 2, name: 'Verified credentials' })).toBeInTheDocument()
    const marks = screen.getAllByTestId('cert-mark').map((el) => el.textContent)
    expect(marks).toEqual(['DE', 'DA', 'TB', 'PBI', 'AZ'])
  })
  test('links every certification to its credential page', () => {
    render(<MemoryRouter><CertificationsSection /></MemoryRouter>)
    const links = screen.getAllByRole('link', { name: /Verify/ })
    expect(links.map((a) => a.getAttribute('href'))).toEqual(certifications.map((c) => c.verifyLink))
  })
  test('has an addressable education section with the corrected degree', () => {
    const { container } = render(<MemoryRouter><CertificationsSection /></MemoryRouter>)
    expect(container.querySelector('#education')).not.toBeNull()
    expect(screen.getByText('Electronics and Telecommunication Engineering')).toBeInTheDocument()
  })
})
