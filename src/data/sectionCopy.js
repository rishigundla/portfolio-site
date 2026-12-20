import { profile } from './profile'

// Section kickers, headings and intros. Approved by Rishi in Task 2 of the v2 plan.
export const sectionCopy = {
  experience: { kicker: 'Experience', title: 'Where I have worked', intro: profile.summary[2] },
  projects: { kicker: 'Projects', title: 'Things I have built' },
  skills: { kicker: 'Skills', title: 'From the pipeline to the dashboard' },
  certifications: {
    kicker: 'Certifications',
    title: 'Verified credentials',
    intro: 'Every certification links to its credential page.',
  },
  education: { title: 'Education' },
  contact: { title: 'Get in touch' },
}
