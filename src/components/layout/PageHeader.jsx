import { Link } from 'react-router'
import CopyLinkButton from './CopyLinkButton'

export default function PageHeader({ title, intro, crumbs }) {
  return (
    <div className="mb-6">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-1 text-sm text-muted">
          {crumbs.map((c, i) => (
            <span key={c.label}>
              {i > 0 && ' / '}
              {c.to ? <Link to={c.to} className="hover:text-accent">{c.label}</Link> : c.label}
            </span>
          ))}
        </nav>
      )}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-3xl">
          <h1 className="text-2xl sm:text-3xl font-bold text-ink">{title}</h1>
          {intro && <p className="mt-2 text-body leading-relaxed">{intro}</p>}
        </div>
        <CopyLinkButton />
      </div>
    </div>
  )
}
