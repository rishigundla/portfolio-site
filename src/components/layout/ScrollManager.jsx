import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'

// Scrolls to the top on a page change, but not when moving between
// project tabs and project popups, so the grid keeps its place.
export default function ScrollManager() {
  const { pathname } = useLocation()
  const previous = useRef(pathname)
  useEffect(() => {
    const inProjects = (p) => p.toLowerCase().startsWith('/projects')
    if (!(inProjects(previous.current) && inProjects(pathname))) window.scrollTo(0, 0)
    previous.current = pathname
  }, [pathname])
  return null
}
