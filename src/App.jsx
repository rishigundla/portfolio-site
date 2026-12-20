import { useLocation } from 'react-router'
import { getRoute } from './site/routes'
import { usePageMeta } from './site/usePageMeta'
import Layout from './components/layout/Layout'
import ScrollManager from './components/layout/ScrollManager'
import HomePage from './components/pages/HomePage'
import ExperiencePage from './components/pages/ExperiencePage'
import ProjectsPage from './components/pages/ProjectsPage'
import SkillsPage from './components/pages/SkillsPage'
import CertificationsPage from './components/pages/CertificationsPage'
import ContactPage from './components/pages/ContactPage'
import NotFoundPage from './components/pages/NotFoundPage'

const PAGES = {
  home: HomePage,
  experience: ExperiencePage,
  projects: ProjectsPage,
  project: ProjectsPage,
  skills: SkillsPage,
  certifications: CertificationsPage,
  contact: ContactPage,
}

// Every address resolves through getRoute, the single address table.
export default function App() {
  const { pathname } = useLocation()
  const route = getRoute(pathname)
  usePageMeta(route)
  const Page = route ? PAGES[route.kind] : NotFoundPage
  return (
    <Layout>
      <ScrollManager />
      <Page route={route} />
    </Layout>
  )
}
