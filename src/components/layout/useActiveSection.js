import { useEffect, useState } from 'react'
import { SECTIONS } from '../../site/sections'

const BAR = 90

// The section whose top has passed the top bar most recently. At the very
// bottom of the page the last section wins, because Contact can never reach
// the top. Above the first section nothing is active.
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
        if (el && el.getBoundingClientRect().top <= BAR) current = s.id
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
