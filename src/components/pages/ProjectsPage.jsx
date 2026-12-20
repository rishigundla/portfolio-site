import { useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import PageHeader from '../layout/PageHeader'
import ProjectCard from './projects/ProjectCard'
import ProjectModal from './projects/ProjectModal'
import { projects } from '../../data/projects'
import { CATEGORIES, getRoute } from '../../site/routes'

const TABS = [{ key: null, label: 'All', to: '/projects' }, ...CATEGORIES.map((c) => ({ ...c, to: `/projects/${c.key}` }))]

export default function ProjectsPage({ route }) {
  const navigate = useNavigate()
  const from = useLocation().state?.from
  // A popup opened from the All tab keeps the All grid behind it and closes
  // back to All. A popup opened directly closes to its own category.
  const category = route.project && from === '/projects' ? null : (route.category ?? null)
  const label = CATEGORIES.find((c) => c.key === category)?.label
  const listRoute = getRoute(category ? `/projects/${category}` : '/projects')
  const shown = category ? projects.filter((p) => p.category === category) : projects
  const listPath = category ? `/projects/${category}` : '/projects'
  const close = useCallback(
    () => navigate(from ?? `/projects/${route.category}`, { preventScrollReset: true }),
    [navigate, from, route.category],
  )

  return (
    <>
      <PageHeader
        title={label ? `${label} projects` : 'Projects'}
        intro={listRoute.intro}
        crumbs={label ? [{ label: 'Projects', to: '/projects' }, { label }] : undefined}
      />
      <div role="tablist" aria-label="Project categories" className="mb-6 flex flex-wrap gap-2">
        {TABS.map((t) => {
          const active = t.key === category
          return (
            <Link
              key={t.label}
              to={t.to}
              role="tab"
              aria-selected={active}
              preventScrollReset
              className={`rounded-full border px-4 py-1.5 text-sm ${
                active ? 'border-accent bg-accent font-semibold text-white' : 'border-[#cbd5e1] bg-panel text-body hover:border-accent hover:text-accent'
              }`}
            >
              {active ? `${t.label} · ${shown.length}` : t.label}
            </Link>
          )
        })}
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p) => (
          <ProjectCard
            key={p.slug}
            project={p}
            onOpen={() =>
              navigate(`/projects/${p.category}/${p.slug}`, { preventScrollReset: true, state: { from: listPath } })
            }
          />
        ))}
      </div>
      {route.project && <ProjectModal project={route.project} onClose={close} />}
    </>
  )
}
