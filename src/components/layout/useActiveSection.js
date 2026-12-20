import { useEffect, useState } from 'react'
import { SECTIONS } from '../../site/sections'

// Reports the id of the section most in view, for the top bar highlight.
export function useActiveSection() {
  const [active, setActive] = useState(null)
  useEffect(() => {
    if (typeof window.IntersectionObserver === 'undefined') return undefined
    const visible = new Map()
    const observer = new window.IntersectionObserver(
      (entries) => {
        for (const e of entries) visible.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0)
        let best = null
        let ratio = 0
        for (const s of SECTIONS) {
          const r = visible.get(s.id) ?? 0
          if (r > ratio) {
            ratio = r
            best = s.id
          }
        }
        setActive(best)
      },
      { rootMargin: '-84px 0px -40% 0px', threshold: [0, 0.1, 0.25, 0.5] },
    )
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])
  return active
}
