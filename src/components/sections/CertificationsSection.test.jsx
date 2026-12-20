import { afterEach, describe, expect, test } from 'vitest'
import { cleanup, render, screen, within } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import CertificationsSection from './CertificationsSection'
import { certifications } from '../../data/certifications'

afterEach(cleanup)

function renderPage() {
  render(<MemoryRouter><CertificationsSection /></MemoryRouter>)
}
const cardFor = (c) => screen.getByRole('link', { name: new RegExp(c.title) })

describe('CertificationsSection', () => {
  test('shows the heading and the intro', () => {
    renderPage()
    expect(screen.getByRole('heading', { level: 2, name: 'Verified credentials' })).toBeInTheDocument()
    expect(screen.getByText('Every certification links to its credential page.')).toBeInTheDocument()
  })
  test('links every certification to its credential page, named by its full title', () => {
    renderPage()
    for (const c of certifications) expect(cardFor(c)).toHaveAttribute('href', c.verifyLink)
  })
  test('shows the issuer label, the short name and the badge image', () => {
    renderPage()
    for (const c of certifications) {
      const card = cardFor(c)
      expect(within(card).getByText(c.issuerLabel)).toBeInTheDocument()
      expect(within(card).getByText(c.shortName)).toBeInTheDocument()
      expect(within(card).getByRole('img', { name: `${c.title} badge` })).toHaveAttribute('src', c.badgeImage)
    }
  })
  test('features the two Databricks credentials above the other three', () => {
    renderPage()
    const featured = certifications.filter((c) => c.featured)
    const rest = certifications.filter((c) => !c.featured)
    expect(featured).toHaveLength(2)
    for (const c of featured) expect(within(cardFor(c)).getByText('Verify credential ↗')).toBeInTheDocument()
    for (const c of rest) expect(within(cardFor(c)).getByText('Verify ↗')).toBeInTheDocument()
    const position = cardFor(featured[1]).compareDocumentPosition(cardFor(rest[0]))
    expect(position & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })
  test('every card has a circle in its brand color and no monogram', () => {
    renderPage()
    for (const c of certifications) {
      expect(cardFor(c).querySelector(`[data-brand="${c.brand}"]`)).not.toBeNull()
    }
    expect(screen.queryAllByTestId('cert-mark')).toEqual([])
  })
  test('short names clamp to two lines and the small cards get room before three columns', () => {
    renderPage()
    for (const c of certifications) {
      const name = within(cardFor(c)).getByText(c.shortName)
      expect(name).toHaveClass('line-clamp-2')
      expect(name).not.toHaveClass('block')
    }
    const smallRow = cardFor(certifications.find((c) => !c.featured)).parentElement
    expect(smallRow).toHaveClass('sm:grid-cols-2', 'lg:grid-cols-3')
    expect(smallRow).not.toHaveClass('md:grid-cols-3')
  })
})
