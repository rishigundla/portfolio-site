import { useCallback } from 'react'
import { Link, useNavigate } from 'react-router'
import PageHeader from '../layout/PageHeader'
import ProjectCard from './projects/ProjectCard'
import ProjectModal from './projects/ProjectModal'
import { projects } from '../../data/projects'
import { CATEGORIES, getRoute } from '../../site/routes'

const TABS = [{ key: null, label: 'All', to: '/projects' }, ...CATEGORIES.map((c) => ({ ...c, to: `/projects/${c.key}` }))]

export default function ProjectsPage({ route }) {
  const navigate = useNavigate()
  const category = route.category ?? null
  const label = CATEGORIES.find((c) => c.key === category)?.label
  const listRoute = getRoute(category ? `/projects/${category}` : '/projects')
  const shown = category ? projects.filter((p) => p.category === category) : projects
  const close = useCallback(() => navigate(`/projects/${category}`, { preventScrollReset: true }), [navigate, category])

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
            onOpen={() => navigate(`/projects/${p.category}/${p.slug}`, { preventScrollReset: true })}
          />
        ))}
      </div>
      {route.project && <ProjectModal project={route.project} onClose={close} />}
    </>
  )
}
