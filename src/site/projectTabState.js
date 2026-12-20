import { createContext, useContext } from 'react'

// The selected project tab, shared by the Projects section, the top bar and
// the hero so every Projects link returns to the tab the visitor chose.
export const ProjectTabContext = createContext([null, () => {}])

export const tabPath = (key) => (key ? `/projects/${key}` : '/projects')

export function useProjectTab() {
  return useContext(ProjectTabContext)
}
