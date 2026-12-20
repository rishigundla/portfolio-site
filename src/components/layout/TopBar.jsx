import { useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router'
import { SECTIONS } from '../../site/sections'
import { scrollToSection, scrollToTop } from '../../site/scroll'
import { tabPath, useProjectTab } from '../../site/projectTabState'

// A floating glass pill, fixed to the top so it stays on screen while the page
// scrolls. The current section is a solid teal pill.
export default function TopBar({ active = null }) {
  const navigate = useNavigate()
  const [tab] = useProjectTab()
  const navRef = useRef(null)
  const pathOf = (s) => (s.id === 'projects' ? tabPath(tab) : s.path)

  // On a narrow screen the links scroll sideways inside the pill, so keep the
  // current one in view.
  useEffect(() => {
    const nav = navRef.current
    if (!nav || !active || nav.scrollWidth <= nav.clientWidth || !nav.scrollTo) return
    const link = nav.querySelector(`[data-section="${active}"]`)
    if (!link) return
    nav.scrollTo({ left: link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2, behavior: 'smooth' })
  }, [active])

  function go(e, section) {
    // On the one page: scroll in place and replace the address. Elsewhere
    // (the not found page) the link navigates normally.
    if (section.id === 'overview') {
      if (!document.getElementById('overview')) return
      e.preventDefault()
      scrollToTop(true)
      navigate('/', { replace: true, preventScrollReset: true })
      return
    }
    if (scrollToSection(section.id, true)) {
      e.preventDefault()
      navigate(pathOf(section), { replace: true, preventScrollReset: true })
    }
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-3 pt-3">
      <nav
        ref={navRef}
        aria-label="Main"
        className="pointer-events-auto max-w-full overflow-x-auto rounded-full border border-line bg-white/80 p-[5px] shadow-[0_8px_24px_rgba(14,23,38,.08)] backdrop-blur-md [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex gap-0.5">
          {SECTIONS.map((s) => {
            const on = active === s.id
            return (
              <li key={s.id}>
                <Link
                  to={pathOf(s)}
                  data-section={s.id}
                  onClick={(e) => go(e, s)}
                  aria-current={on ? 'location' : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:px-[15px] sm:py-2 sm:text-[14.5px] motion-safe:transition-colors ${
                    on
                      ? 'bg-accent text-white shadow-[0_4px_10px_rgba(15,118,110,.3)]'
                      : 'text-body hover:bg-tint hover:text-accent'
                  }`}
                >
                  {s.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </header>
  )
}
