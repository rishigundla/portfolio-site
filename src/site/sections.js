export const SECTIONS = [
  { id: 'overview', label: 'Overview', path: '/' },
  { id: 'experience', label: 'Experience', path: '/experience' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'certifications', label: 'Certifications', path: '/certifications' },
  { id: 'education', label: 'Education', path: '/education' },
]

const BY_KIND = {
  experience: 'experience',
  projects: 'projects',
  project: 'projects',
  skills: 'skills',
  certifications: 'certifications',
  education: 'education',
}

export function sectionFor(route) {
  return (route && BY_KIND[route.kind]) || null
}
