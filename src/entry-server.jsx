import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import App from './App'
import { getRoute, headFor } from './site/routes'

export { allPaths, getRoute } from './site/routes'

export function render(url) {
  const route = getRoute(url)
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  )
  return { html, head: headFor(route), status: route ? 200 : 404 }
}
