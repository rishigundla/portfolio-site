import { useLocation } from 'react-router'
import { getRoute } from './site/routes'
import { usePageMeta } from './site/usePageMeta'
import Layout from './components/layout/Layout'
import OnePage from './components/OnePage'
import NotFoundPage from './components/pages/NotFoundPage'

// Every address resolves through getRoute. Valid ones render the one page.
export default function App() {
  const { pathname } = useLocation()
  const route = getRoute(pathname)
  usePageMeta(route)
  return <Layout>{route ? <OnePage route={route} /> : <NotFoundPage />}</Layout>
}
