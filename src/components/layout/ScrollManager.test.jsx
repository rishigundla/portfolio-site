import { afterEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, useNavigate } from 'react-router'
import ScrollManager from './ScrollManager'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function Nav() {
  const navigate = useNavigate()
  return (
    <>
      <button onClick={() => navigate('/skills')}>skills</button>
      <button onClick={() => navigate('/certifications#education')}>education</button>
    </>
  )
}
function setup(start) {
  const spy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {})
  render(<MemoryRouter initialEntries={[start]}><ScrollManager /><Nav /></MemoryRouter>)
  return spy
}

describe('ScrollManager', () => {
  test('does not scroll on the first load, so a #education link keeps its place', () => {
    const spy = setup('/certifications#education')
    expect(spy).not.toHaveBeenCalled()
  })
  test('scrolls to the top when moving to another page', async () => {
    const spy = setup('/experience')
    await userEvent.click(screen.getByText('skills'))
    expect(spy).toHaveBeenCalledWith(0, 0)
  })
  test('does not scroll to the top when the new address has a hash', async () => {
    const spy = setup('/experience')
    await userEvent.click(screen.getByText('education'))
    expect(spy).not.toHaveBeenCalled()
  })
})
