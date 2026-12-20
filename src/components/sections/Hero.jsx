import { Link, useNavigate } from 'react-router'
import { profile } from '../../data/profile'
import { scrollToSection } from '../../site/scroll'
import { tabPath, useProjectTab } from '../../site/projectTabState'
import { DownloadIcon, FolderIcon } from '../icons'
import { card, container, iconLink, pillPrimary, pillSoft } from '../ui'

const external = { target: '_blank', rel: 'noopener noreferrer' }

// Photo badge spots from 1280 px up. The badges hang outside the photo edges
// and sit in its corners and on the shoulders, away from the face (the two
// Tableau badges and the Power BI badge hang furthest out, as Rishi asked): top left,
// right upper, right lower, bottom left. Below 1280 px they sit in a 2 by 2
// grid under the photo.
const BADGE_SPOT = [
  'xl:-left-[88px] xl:-top-4',
  'xl:-right-[72px] xl:top-[13%] 2xl:-right-24',
  'xl:-right-[72px] xl:bottom-[20%] 2xl:-right-24',
  'xl:-left-14 xl:-bottom-4',
]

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
    <div id="overview" className="bg-gradient-to-b from-tint to-white pb-20 pt-24 sm:pt-[120px]">
      <div className={`${container} grid items-center gap-12 md:grid-cols-[1.25fr_1fr] md:gap-16`}>
        <div data-reveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[13.5px] font-semibold text-body">
            <i className="inline-block h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
            {profile.role} at {profile.company}
          </span>
          <h1 className="mb-5 mt-5 text-[38px] font-extrabold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[48px] lg:text-[54px]">
            {profile.headline.lead}
            <span className="text-accent">{profile.headline.accent}</span>
          </h1>
          <p className="mb-8 max-w-[580px] text-[18.5px] leading-relaxed text-body">{profile.heroLead}</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link to={tabPath(tab)} onClick={viewProjects} className={pillPrimary}>
              <FolderIcon />
              View projects
            </Link>
            <a href={profile.resume} className={pillSoft} {...external}>
              <DownloadIcon />
              Download resume
            </a>
            <span className="mx-1.5 hidden h-8 w-px bg-line xl:block" aria-hidden="true" />
            <ul className="flex basis-full gap-2.5 xl:basis-auto" aria-label="Profiles">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    title={s.label}
                    className={iconLink}
                    {...(s.href.startsWith('mailto:') ? {} : external)}
                  >
                    <img src={s.logo} alt="" width="20" height="20" className="h-5 w-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative xl:px-10" data-reveal>
          <div className="relative">
            <img
              src={profile.photo}
              alt={profile.name}
              width="520"
              height="546"
              className="aspect-[1/1.05] w-full rounded-[32px] object-cover shadow-photo"
            />
            <div className="mt-4 grid grid-cols-2 gap-3 xl:mt-0 xl:block">
              {profile.badges.map((b, i) => (
                <div
                  key={b.title}
                  data-badge
                  className={`flex items-center gap-2.5 rounded-2xl bg-white px-3.5 py-3 text-[13px] leading-snug text-body shadow-float xl:absolute xl:whitespace-nowrap ${BADGE_SPOT[i]}`}
                >
                  <span className="grid h-8 w-8 flex-none place-items-center rounded-lg bg-band">
                    <img src={b.logo} alt="" width="18" height="18" className="h-[18px] w-[18px]" />
                  </span>
                  <span>
                    <b className="block text-[14.5px] text-ink">{b.title}</b>
                    {b.sub}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ul className={`${container} mt-14 grid grid-cols-2 gap-4 lg:grid-cols-[1fr_1fr_1.45fr_1.1fr]`} data-reveal>
        {profile.facts.map((f, i) => (
          <li key={f.label} className={`${card} px-5 py-[18px] ${i >= 2 ? 'max-sm:col-span-2' : ''}`}>
            <small className="block text-[13px] font-semibold text-muted">{f.label}</small>
            <b className={`mt-0.5 block text-[17px] text-ink ${i >= 2 ? 'whitespace-nowrap' : ''}`}>{f.value}</b>
          </li>
        ))}
      </ul>
    </div>
  )
}
