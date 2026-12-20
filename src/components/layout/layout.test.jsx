import { afterEach, describe, expect, test, vi } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import App from '../../App'
import TopBar from './TopBar'
import CopyLinkButton from './CopyLinkButton'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function setClipboard(value) {
  Object.defineProperty(navigator, 'clipboard', { value, configurable: true })
}

describe('TopBar', () => {
  test('links Resume to the PDF', () => {
    render(<MemoryRouter><TopBar /></MemoryRouter>)
    expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/Rishikesh_Gundla_Resume.pdf')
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

describe('CopyLinkButton', () => {
  test('copies the current address', async () => {
    const writeText = vi.fn().mockResolvedValue()
    setClipboard({ writeText })
    render(<CopyLinkButton path="/skills" />)
    await userEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(writeText).toHaveBeenCalledWith(`${window.location.origin}/skills`)
    expect(await screen.findByRole('button', { name: 'Link copied' })).toBeInTheDocument()
  })
  test('falls back to a selectable address when the clipboard is missing', async () => {
    setClipboard(undefined)
    render(<CopyLinkButton path="/skills" />)
    await userEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(await screen.findByRole('button', { name: 'Copy failed' })).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveValue(`${window.location.origin}/skills`)
  })
  test('falls back when the clipboard rejects', async () => {
    setClipboard({ writeText: vi.fn().mockRejectedValue(new Error('denied')) })
    render(<CopyLinkButton path="/skills" />)
    await userEvent.click(screen.getByRole('button', { name: 'Copy link' }))
    expect(await screen.findByRole('button', { name: 'Copy failed' })).toBeInTheDocument()
    expect(screen.getByRole('textbox')).toHaveValue(`${window.location.origin}/skills`)
  })
})
