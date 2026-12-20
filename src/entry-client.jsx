import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App'
import { redirectTarget } from './site/routes'

const target = redirectTarget(location.pathname, location.search, location.hash)
if (target) {
  location.replace(target)
} else {
  hydrateRoot(
    document.getElementById('root'),
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}
