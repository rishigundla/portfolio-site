import { useEffect, useState } from 'react'
import { SECTIONS } from '../../site/sections'

// A section counts as reached once its top is within a few pixels of where a
// section link lands it: its scroll margin, which is the top bar height
// (84 px, or 124 px on phones where the bar wraps to two lines).
const FALLBACK_MARGIN = 84
const SLACK = 6

function reached(el) {
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || FALLBACK_MARGIN
  return el.getBoundingClientRect().top <= margin + SLACK
}

// The section whose top has passed the top bar most recently. At the very
// bottom of the page the last section wins, because a short last section can
// never reach the top. Above the first section nothing is active.
export function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const root = document.documentElement
      const atBottom = window.innerHeight + window.scrollY >= root.scrollHeight - 2
      let current = null
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && reached(el)) current = s.id
      }
      if (atBottom && document.getElementById(SECTIONS.at(-1).id)) current = SECTIONS.at(-1).id
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame ? window.requestAnimationFrame(update) : (update(), 0)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame && window.cancelAnimationFrame) window.cancelAnimationFrame(frame)
    }
  }, [])
  return active
}
