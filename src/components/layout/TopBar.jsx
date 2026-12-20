import { Link, NavLink } from 'react-router'
import { profile } from '../../data/profile'

const LINKS = [
  { to: '/experience', label: 'Experience' },
  { to: '/projects', label: 'Projects' },
  { to: '/skills', label: 'Skills' },
  { to: '/certifications', label: 'Certifications' },
  { to: '/contact', label: 'Contact' },
]

export default function TopBar() {
  return (
    <header className="bg-panel border-b border-line">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-3 flex flex-wrap items-center gap-x-6 gap-y-2">
        <Link to="/" className="font-semibold text-ink mr-auto">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="order-last w-full sm:order-none sm:w-auto">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {LINKS.map((l) => (
              <li key={l.to}>
                <NavLink
                  to={l.to}
                  className={({ isActive }) =>
                    isActive ? 'text-accent font-semibold' : 'text-body hover:text-accent'
                  }
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-accent px-3 py-1.5 text-sm font-semibold text-white hover:bg-chip-ink"
        >
          Resume
        </a>
      </div>
    </header>
  )
}
