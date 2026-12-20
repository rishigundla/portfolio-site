import PageHeader from '../layout/PageHeader'
import { profile } from '../../data/profile'
import { buttonPrimary, label, panel } from '../ui'

export default function ContactPage({ route }) {
  const items = [
    { label: 'Email', href: `mailto:${profile.email}`, value: profile.email },
    { label: 'LinkedIn', href: profile.linkedin, value: 'linkedin.com/in/rishikeshgundla' },
    { label: 'GitHub', href: profile.github, value: 'github.com/rishigundla' },
    { label: 'Tableau Public', href: profile.tableauPublic, value: 'public.tableau.com/app/profile/rishikeshgundla' },
  ]
  return (
    <>
      <PageHeader title="Contact" intro={route.intro} />
      <ul className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              {...(item.href.startsWith('mailto') ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className={`${panel} block p-5 hover:border-accent`}
            >
              <span className={label}>{item.label}</span>
              <span className="mt-1 block break-words font-semibold text-ink">{item.value}</span>
            </a>
          </li>
        ))}
      </ul>
      <a href={profile.resume} target="_blank" rel="noopener noreferrer" className={buttonPrimary}>
        Download resume
      </a>
    </>
  )
}
