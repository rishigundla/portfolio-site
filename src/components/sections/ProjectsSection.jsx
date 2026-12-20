import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import SectionHeader from '../layout/SectionHeader'
import ProjectCard from './projects/ProjectCard'
import ProjectModal from './projects/ProjectModal'
import { projects } from '../../data/projects'
import { sectionCopy } from '../../data/sectionCopy'
import { CATEGORIES, getRoute } from '../../site/routes'
import { tabPath, useProjectTab } from '../../site/projectTabState'

const TABS = [{ key: null, label: 'All' }, ...CATEGORIES]

export default function ProjectsSection({ route }) {
  const navigate = useNavigate()
  // The tab comes from the address on load and from tab clicks, and is shared
  // with the top bar. Leaving the section keeps it, and a bare /projects
  // address (the top bar link) never resets it.
  const [tab, setTab] = useProjectTab()
  const [seenPath, setSeenPath] = useState(route.path)
  if (route.path !== seenPath) {
    setSeenPath(route.path)
    if (route.kind === 'projects' && route.category && route.category !== tab) setTab(route.category)
  }

  const shown = tab ? projects.filter((p) => p.category === tab) : projects
  const copy = sectionCopy.projects
  const close = () => navigate(tabPath(tab), { replace: true, preventScrollReset: true })

  return (
    <section id="projects" className="bg-band py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={getRoute(tabPath(tab)).intro} path={tabPath(tab)} />
        <div role="tablist" aria-label="Project categories" className="-mt-3 mb-7 flex flex-wrap gap-2" data-reveal>
          {TABS.map((t) => {
            const active = t.key === tab
            return (
              <Link
                key={t.label}
                to={tabPath(t.key)}
                role="tab"
                aria-selected={active}
                replace
                preventScrollReset
                onClick={() => setTab(t.key)}
                className={`rounded-[10px] border px-4 py-2 text-sm font-semibold ${
                  active ? 'border-ink bg-ink text-white' : 'border-line bg-white text-body hover:border-accent hover:text-accent'
                }`}
              >
                {active ? `${t.label} · ${shown.length}` : t.label}
              </Link>
            )
          })}
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProjectCard
              key={p.slug}
              project={p}
              onOpen={() => navigate(`/projects/${p.category}/${p.slug}`, { preventScrollReset: true })}
            />
          ))}
        </div>
      </div>
      {route.project && <ProjectModal project={route.project} onClose={close} />}
    </section>
  )
}
