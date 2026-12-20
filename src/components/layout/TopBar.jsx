import { Link, useNavigate } from 'react-router'
import { profile } from '../../data/profile'
import { SECTIONS } from '../../site/sections'
import { scrollToSection, scrollToTop } from '../../site/scroll'
import { tabPath, useProjectTab } from '../../site/projectTabState'

export default function TopBar({ active = null }) {
  const navigate = useNavigate()
  const [tab] = useProjectTab()
  const pathOf = (s) => (s.id === 'projects' ? tabPath(tab) : s.path)

  function go(e, section) {
    // On the one page: scroll in place and replace the address. Elsewhere
    // (the not found page) the link navigates normally.
    if (scrollToSection(section.id, true)) {
      e.preventDefault()
      navigate(pathOf(section), { replace: true, preventScrollReset: true })
    }
  }

  function home(e) {
    if (document.getElementById('experience')) {
      e.preventDefault()
      scrollToTop(true)
      navigate('/', { replace: true, preventScrollReset: true })
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-[1140px] flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3 sm:px-8">
        <Link to="/" onClick={home} className="mr-auto font-extrabold tracking-tight text-ink">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[14.5px] font-medium">
            {SECTIONS.map((s) => (
              <li key={s.id}>
                <Link
                  to={pathOf(s)}
                  onClick={(e) => go(e, s)}
                  aria-current={active === s.id ? 'location' : undefined}
                  className={active === s.id ? 'text-accent' : 'text-body hover:text-accent'}
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-btn bg-accent px-4 py-2 text-sm font-bold text-white shadow-btn hover:bg-accentDark"
        >
          Resume
        </a>
      </div>
    </header>
  )
}
