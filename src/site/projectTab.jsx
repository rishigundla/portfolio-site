import { useState } from 'react'
import { ProjectTabContext } from './projectTabState'

export function ProjectTabProvider({ initial, children }) {
  const value = useState(initial)
  return <ProjectTabContext.Provider value={value}>{children}</ProjectTabContext.Provider>
}
