import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { sectionFor } from '../site/sections'
import { scrollToSection } from '../site/scroll'
import { useReveal } from '../site/useReveal'
import Hero from './sections/Hero'
import ExperienceSection from './sections/ExperienceSection'
import ProjectsSection from './sections/ProjectsSection'
import SkillsSection from './sections/SkillsSection'
import CertificationsSection from './sections/CertificationsSection'
import EducationSection from './sections/EducationSection'

// The whole site on one page. The address picks the section to land on, the
// project tab and the popup.
export default function OnePage({ route }) {
  const { hash } = useLocation()
  useReveal()
  useEffect(() => {
    const target = hash ? hash.slice(1) : sectionFor(route)
    if (!target) return
    // Land after the web font has loaded, otherwise the font swap moves the
    // content and the section ends up lower than the top bar.
    const land = () => scrollToSection(target, false)
    if (document.fonts?.ready) document.fonts.ready.then(land)
    else land()
    // First load only: later moves scroll from the top bar itself.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <>
      <Hero />
      <ExperienceSection />
      <ProjectsSection route={route} />
      <SkillsSection />
      <CertificationsSection />
      <EducationSection />
    </>
  )
}
