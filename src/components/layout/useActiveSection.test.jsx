import { afterEach, describe, expect, test, vi } from 'vitest'
import { act, cleanup, render, screen } from '@testing-library/react'
import { useActiveSection } from './useActiveSection'

const IDS = ['experience', 'projects', 'skills', 'certifications', 'education']
let tops

function Probe() {
  const active = useActiveSection()
  return (
    <>
      {IDS.map((id) => <section key={id} id={id} />)}
      <output data-testid="active">{active ?? 'none'}</output>
    </>
  )
}

function setup(sectionTops, { atBottom = false } = {}) {
  tops = sectionTops
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockImplementation(function () {
    return { top: tops[this.id] ?? 0, height: 600 }
  })
  Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true })
  Object.defineProperty(window, 'scrollY', { value: atBottom ? 9200 : 3000, configurable: true })
  Object.defineProperty(document.documentElement, 'scrollHeight', { value: 10000, configurable: true })
  render(<Probe />)
  act(() => { window.dispatchEvent(new Event('scroll')) })
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

describe('useActiveSection', () => {
  test('picks the last section whose top has passed the bar', () => {
    setup({ experience: -900, projects: 40, skills: 700, certifications: 1500, education: 2200 })
    expect(screen.getByTestId('active')).toHaveTextContent('projects')
  })
  test('shows nothing above the first section', () => {
    setup({ experience: 300, projects: 1200, skills: 2000, certifications: 2800, education: 3600 })
    expect(screen.getByTestId('active')).toHaveTextContent('none')
  })
  test('picks Contact at the bottom of the page', () => {
    setup({ experience: -6000, projects: -4000, skills: -1500, certifications: -200, education: 400 }, { atBottom: true })
    expect(screen.getByTestId('active')).toHaveTextContent('education')
  })
  test('on phones, where the bar is taller, a section that landed under the bar is active', () => {
    const style = document.createElement('style')
    style.textContent = 'section { scroll-margin-top: 124px }'
    document.head.appendChild(style)
    setup({ experience: -900, projects: 124, skills: 900, certifications: 1700, education: 2400 })
    expect(screen.getByTestId('active')).toHaveTextContent('projects')
    style.remove()
  })
  test('the home section counts as Overview at the top of the page', () => {
    const hero = document.createElement('div')
    hero.id = 'overview'
    document.body.appendChild(hero)
    setup({ overview: 0, experience: 700, projects: 1500, skills: 2300, certifications: 3100, education: 3900 })
    expect(screen.getByTestId('active')).toHaveTextContent('overview')
    hero.remove()
  })
})
