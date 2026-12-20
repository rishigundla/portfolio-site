import { useEffect } from 'react'

// Fades items in the first time they enter the viewport. Nothing is hidden
// until this hook has run and marked the document, so the prerendered page is
// fully readable without JavaScript. Reduced motion turns it off.
export function useReveal() {
  useEffect(() => {
    const items = [...document.querySelectorAll('[data-reveal]')]
    const show = (el) => el.classList.add('is-visible')
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (reduce || typeof window.IntersectionObserver === 'undefined') {
      items.forEach(show)
      return undefined
    }
    const observer = new window.IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            show(entry.target)
            obs.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.12 },
    )
    for (const el of items) {
      if (el.getBoundingClientRect().top < window.innerHeight) show(el)
      else observer.observe(el)
    }
    const root = document.documentElement
    root.classList.add('motion-ready')
    return () => {
      observer.disconnect()
      root.classList.remove('motion-ready')
    }
  }, [])
}
