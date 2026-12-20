import { useLocation } from 'react-router'
import { getRoute } from './site/routes'
import { usePageMeta } from './site/usePageMeta'
import { ProjectTabProvider } from './site/projectTab'
import Layout from './components/layout/Layout'
import OnePage from './components/OnePage'
import NotFoundPage from './components/pages/NotFoundPage'

const initialTab = (route) => (route && (route.kind === 'projects' || route.kind === 'project') ? (route.category ?? null) : null)

// Every address resolves through getRoute. Valid ones render the one page.
export default function App() {
  const { pathname } = useLocation()
  const route = getRoute(pathname)
  usePageMeta(route)
  return (
    <ProjectTabProvider initial={initialTab(route)}>
      <Layout>{route ? <OnePage route={route} /> : <NotFoundPage />}</Layout>
    </ProjectTabProvider>
  )
}
