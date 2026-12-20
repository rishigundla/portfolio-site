import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import SectionHeader from '../layout/SectionHeader'
import ProjectCard from './projects/ProjectCard'
import ProjectModal from './projects/ProjectModal'
import ToolLogo from '../ToolLogo'
import { projects } from '../../data/projects'
import { sectionCopy } from '../../data/sectionCopy'
import { CATEGORIES, getRoute } from '../../site/routes'
import { tabPath, useProjectTab } from '../../site/projectTabState'
import { container } from '../ui'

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
      <div className={container}>
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={getRoute(tabPath(tab)).intro} />
        <div
          role="tablist"
          aria-label="Project categories"
          className="-mt-3 mb-7 flex gap-6 overflow-x-auto overflow-y-hidden border-b border-line [scrollbar-width:none] sm:gap-7 [&::-webkit-scrollbar]:hidden"
          data-reveal
        >
          {TABS.map((t) => {
            const active = t.key === tab
            const count = t.key ? projects.filter((p) => p.category === t.key).length : projects.length
            return (
              <Link
                key={t.label}
                to={tabPath(t.key)}
                role="tab"
                aria-selected={active}
                replace
                preventScrollReset
                onClick={() => setTab(t.key)}
                className={`-mb-px inline-flex items-center gap-2 whitespace-nowrap border-b-[2.5px] px-0.5 pb-3 text-[14.5px] font-semibold ${
                  active ? 'border-accent text-ink' : 'border-transparent text-body hover:text-ink'
                }`}
              >
                {t.key && <ToolLogo name={t.label} className="h-[18px] w-[18px]" />}
                {t.label}
                <span
                  className={`rounded-full px-2 py-px text-[11.5px] font-bold ${
                    active ? 'bg-tint text-accent' : 'bg-[#f1f4f8] text-body'
                  }`}
                >
                  {count}
                </span>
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
