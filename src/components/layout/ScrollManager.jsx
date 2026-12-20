import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// Scrolls to the top on a page change. It leaves the first load alone (the
// browser restores the position or jumps to the #hash), skips addresses with
// a hash, and skips moves between project tabs and popups so the grid keeps
// its place.
export default function ScrollManager() {
  const { pathname, hash } = useLocation()
  const previous = useRef(null)
  useEffect(() => {
    const before = previous.current
    previous.current = pathname
    if (before === null || hash) return
    const inProjects = (p) => p.toLowerCase().startsWith('/projects')
    if (!(inProjects(before) && inProjects(pathname))) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
