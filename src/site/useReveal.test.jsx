import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { useReveal } from './useReveal'

let observed
class FakeObserver {
  constructor(cb) {
    this.cb = cb
    observed = this
    this.targets = []
  }
  observe(el) { this.targets.push(el) }
  unobserve(el) { this.targets = this.targets.filter((t) => t !== el) }
  disconnect() { this.targets = [] }
  trigger(el, isIntersecting) { this.cb([{ target: el, isIntersecting }], this) }
}

function setMotion(reduce) {
  window.matchMedia = vi.fn().mockImplementation((q) => ({ matches: q.includes('reduce') ? reduce : false, media: q }))
}

function Probe() {
  useReveal()
  return (
    <>
      <div data-reveal data-testid="top">top</div>
      <div data-reveal data-testid="below">below</div>
    </>
  )
}

beforeEach(() => {
  window.IntersectionObserver = FakeObserver
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function () {
    return { top: this.dataset.testid === 'top' ? 100 : 2000 }
  })
  window.innerHeight = 800
})
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  document.documentElement.classList.remove('motion-ready')
})

describe('useReveal', () => {
  test('marks the document ready and shows items already in view', () => {
    setMotion(false)
    render(<Probe />)
    expect(document.documentElement).toHaveClass('motion-ready')
    expect(screen.getByTestId('top')).toHaveClass('is-visible')
    expect(screen.getByTestId('below')).not.toHaveClass('is-visible')
  })
  test('reveals an item when it scrolls into view', () => {
    setMotion(false)
    render(<Probe />)
    observed.trigger(screen.getByTestId('below'), true)
    expect(screen.getByTestId('below')).toHaveClass('is-visible')
  })
  test('does nothing hidden when the visitor asks for reduced motion', () => {
    setMotion(true)
    render(<Probe />)
    expect(document.documentElement).not.toHaveClass('motion-ready')
    expect(screen.getByTestId('below')).toHaveClass('is-visible')
  })
  test('hides nothing before the hook runs', () => {
    render(<div data-reveal>x</div>)
    expect(document.documentElement).not.toHaveClass('motion-ready')
  })
})
