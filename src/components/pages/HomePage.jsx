import { Link } from 'react-router'
import { profile } from '../../data/profile'
import { certifications } from '../../data/certifications'
import { buttonPrimary, buttonSecondary, chip, label, panel } from '../ui'

const external = { target: '_blank', rel: 'noopener noreferrer' }

function Tile({ title, wide, children }) {
  return (
    <div className={`${panel} flex flex-col justify-center p-4 ${wide ? 'col-span-2' : ''}`}>
      <div className={label}>{title}</div>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

export default function HomePage() {
  return (
    <div className="grid gap-4 md:grid-cols-[1.15fr_1fr] md:items-stretch">
      <section className={`${panel} flex flex-col p-6 sm:p-7`}>
        <div className="mb-5 flex items-center gap-4">
          <img
            src={profile.photo}
            alt={profile.name}
            width="76"
            height="76"
            className="h-[76px] w-[76px] flex-none rounded-full border border-line object-cover"
          />
          <div>
            <h1 className="text-3xl font-bold leading-tight text-ink">{profile.name}</h1>
            <p className="font-semibold text-accent">
              {profile.role} at {profile.company}
            </p>
          </div>
        </div>
        <p className="mb-3 text-lg font-semibold leading-snug text-ink">{profile.lead}</p>
        {profile.summary.map((para) => (
          <p key={para.slice(0, 24)} className="mb-3 leading-relaxed text-body">
            {para}
          </p>
        ))}
        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <Link to="/projects" className={buttonPrimary}>View projects</Link>
          <a href={profile.resume} className={buttonPrimary} {...external}>Download resume</a>
          <a href={`mailto:${profile.email}`} className={buttonSecondary}>Email me</a>
          <a href={profile.linkedin} className={buttonSecondary} {...external}>LinkedIn</a>
        </div>
      </section>

      <section aria-label="Profile facts" className="grid grid-cols-2 gap-3 md:grid-rows-[1fr_1fr_1fr_1.4fr]">
        <Tile title="Current role">
          <p className="font-semibold">{profile.roleShort}, {profile.company}</p>
        </Tile>
        <Tile title="Experience">
          <p className="font-semibold">{profile.tiles.experience}</p>
        </Tile>
        <Tile title="Recognition" wide>
          <a href={profile.tiles.recognition.href} className="font-semibold hover:text-accent" {...external}>
            {profile.tiles.recognition.label} ↗
          </a>
        </Tile>
        <Tile title="Core stack" wide>
          <p className="font-semibold">{profile.tiles.coreStack.join(' · ')}</p>
        </Tile>
        <Tile title="Certifications" wide>
          <ul className="mt-1 flex flex-wrap gap-1.5">
            {certifications.map((c) => (
              <li key={c.title}>
                <a href={c.verifyLink} className={`${chip} px-3 py-1 text-[12.5px] hover:border-accent`} {...external}>
                  {c.title.replace('Certified ', '')} ↗
                </a>
              </li>
            ))}
          </ul>
        </Tile>
      </section>
    </div>
  )
}
