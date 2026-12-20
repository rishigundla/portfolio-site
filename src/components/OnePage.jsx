import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getRoute } from '../site/routes'
import { sectionFor } from '../site/sections'
import { scrollToSection } from '../site/scroll'
import { useReveal } from '../site/useReveal'
import HomePage from './pages/HomePage'
import ExperiencePage from './pages/ExperiencePage'
import ProjectsPage from './pages/ProjectsPage'
import SkillsPage from './pages/SkillsPage'
import CertificationsPage from './pages/CertificationsPage'
import ContactPage from './pages/ContactPage'

const wrap = 'mx-auto max-w-[1140px] px-5 sm:px-8'

// The whole site on one page. The address picks the section to land on, the
// project tab and the popup. Tasks 4 to 7 replace the v1 page bodies below.
export default function OnePage({ route }) {
  const { hash } = useLocation()
  useReveal()
  useEffect(() => {
    const target = hash ? hash.slice(1) : sectionFor(route)
    if (target) scrollToSection(target, false)
    // First load only: later moves scroll from the top bar itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const projectsRoute = route.kind === 'projects' || route.kind === 'project' ? route : getRoute('/projects')
  return (
    <>
      <div className={`${wrap} py-10`}><HomePage route={route} /></div>
      <section id="experience" className={`${wrap} py-16`}><ExperiencePage route={getRoute('/experience')} /></section>
      <section id="projects" className={`${wrap} py-16`}><ProjectsPage route={projectsRoute} /></section>
      <section id="skills" className={`${wrap} py-16`}><SkillsPage route={getRoute('/skills')} /></section>
      <section id="certifications" className={`${wrap} py-16`}><CertificationsPage route={getRoute('/certifications')} /></section>
      <section id="contact" className={`${wrap} py-16`}><ContactPage route={getRoute('/contact')} /></section>
    </>
  )
}
