import { profile } from '../../data/profile'

export default function Footer() {
  const links = [
    { href: `mailto:${profile.email}`, label: 'Email' },
    { href: profile.linkedin, label: 'LinkedIn' },
    { href: profile.github, label: 'GitHub' },
    { href: profile.tableauPublic, label: 'Tableau Public' },
  ]
  return (
    <footer className="border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-6 flex flex-wrap items-center justify-between gap-4 text-sm">
        <p className="text-muted">
          {profile.name}, {profile.role}
        </p>
        <ul className="flex flex-wrap gap-5">
          {links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-body hover:text-accent"
                {...(l.href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
