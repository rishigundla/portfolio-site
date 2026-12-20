// The card and popup button names where the link goes.
const DASHBOARD_HOSTS = ['app.powerbi.com', 'public.tableau.com']

export const LINK_LABEL = { github: 'GitHub', dashboard: 'Live dashboard', external: 'View project' }

export function linkKind(url) {
  if (!url) return 'none'
  let host
  try {
    host = new URL(url).host
  } catch {
    return 'none'
  }
  if (host === 'github.com') return 'github'
  if (DASHBOARD_HOSTS.includes(host)) return 'dashboard'
  return 'external'
}
