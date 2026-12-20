import { Link, useNavigate } from 'react-router'
import { profile } from '../../data/profile'
import { scrollToSection } from '../../site/scroll'
import { tabPath, useProjectTab } from '../../site/projectTabState'
import { buttonPrimary, buttonSecondary, card } from '../ui'

const external = { target: '_blank', rel: 'noopener noreferrer' }

export default function Hero() {
  const navigate = useNavigate()
  const [tab] = useProjectTab()

  function viewProjects(e) {
    if (scrollToSection('projects', true)) {
      e.preventDefault()
      navigate(tabPath(tab), { replace: true, preventScrollReset: true })
    }
  }

  return (
    <div className="bg-gradient-to-b from-tint to-white pb-20 pt-14 sm:pt-[72px]">
      <div className="mx-auto grid max-w-[1140px] items-center gap-12 px-5 sm:px-8 md:grid-cols-[1.25fr_1fr] md:gap-16">
        <div data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-body">
            <i className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.role} at {profile.company}
          </span>
          <h1 className="mb-5 mt-5 text-[42px] font-extrabold leading-[1.05] tracking-[-0.03em] text-ink sm:text-[56px] lg:text-[64px]">
            I build the pipeline, the data model, <span className="text-accent">and the dashboard.</span>
          </h1>
          <p className="mb-8 max-w-[580px] text-[18.5px] leading-relaxed text-body">{profile.heroLead}</p>
          <div className="flex flex-wrap gap-2.5">
            <Link to={tabPath(tab)} onClick={viewProjects} className={buttonPrimary}>View projects →</Link>
            <a href={profile.resume} className={buttonPrimary} {...external}>Download resume</a>
            <a href={`mailto:${profile.email}`} className={buttonSecondary}>Email me</a>
            <a href={profile.linkedin} className={buttonSecondary} {...external}>LinkedIn</a>
          </div>
        </div>

        <div className="relative" data-reveal>
          <img
            src={profile.photo}
            alt={profile.name}
            width="520"
            height="546"
            className="aspect-[1/1.05] w-full rounded-[32px] object-cover shadow-photo"
          />
          {profile.badges.map((b, i) => (
            <div
              key={b.title}
              className={`mt-3 rounded-2xl bg-white px-[18px] py-3.5 text-sm text-body shadow-float sm:absolute sm:mt-0 ${
                i === 0 ? 'sm:-left-7 sm:bottom-[34px]' : 'sm:-right-5 sm:top-[30px]'
              }`}
            >
              <b className="block text-base text-ink">{b.title}</b>
              {b.sub}
            </div>
          ))}
        </div>
      </div>

      <ul className="mx-auto mt-14 grid max-w-[1140px] grid-cols-2 gap-4 px-5 sm:px-8 md:grid-cols-4" data-reveal>
        {profile.facts.map((f) => (
          <li key={f.label} className={`${card} px-5 py-[18px]`}>
            <small className="block text-[13px] font-semibold text-muted">{f.label}</small>
            <b className="mt-0.5 block text-lg text-ink">{f.value}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
