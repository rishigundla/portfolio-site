export const SECTIONS = [
  { id: 'experience', label: 'Experience', path: '/experience' },
  { id: 'projects', label: 'Projects', path: '/projects' },
  { id: 'skills', label: 'Skills', path: '/skills' },
  { id: 'certifications', label: 'Certifications', path: '/certifications' },
  { id: 'contact', label: 'Contact', path: '/contact' },
]

const BY_KIND = {
  experience: 'experience',
  projects: 'projects',
  project: 'projects',
  skills: 'skills',
  certifications: 'certifications',
  contact: 'contact',
}

export function sectionFor(route) {
  return (route && BY_KIND[route.kind]) || null
}
