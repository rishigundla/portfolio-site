import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import CertificationsPage from './CertificationsPage'
import { getRoute } from '../../site/routes'
import { certifications } from '../../data/certifications'

afterEach(cleanup)

describe('CertificationsPage', () => {
  test('links every certification to its credential page', () => {
    render(<MemoryRouter><CertificationsPage route={getRoute('/certifications')} /></MemoryRouter>)
    const links = screen.getAllByRole('link', { name: /Verify/ })
    expect(links.map((a) => a.getAttribute('href'))).toEqual(certifications.map((c) => c.verifyLink))
  })
  test('has an addressable education section with the corrected degree', () => {
    const { container } = render(<MemoryRouter><CertificationsPage route={getRoute('/certifications')} /></MemoryRouter>)
    expect(container.querySelector('#education')).not.toBeNull()
    expect(screen.getByText('Electronics and Telecommunication Engineering')).toBeInTheDocument()
  })
})
