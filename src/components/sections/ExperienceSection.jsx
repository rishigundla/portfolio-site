import { useState } from 'react'
import SectionHeader from '../layout/SectionHeader'
import { experience } from '../../data/experience'
import { sectionCopy } from '../../data/sectionCopy'
import { slugify } from '../../site/slug'
import { chip } from '../ui'

function Role({ role }) {
  const limit = role.visible === 'all' ? role.bullets.length : role.visible
  const [open, setOpen] = useState(false)
  const shown = open ? role.bullets : role.bullets.slice(0, limit)
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-5 gap-y-1">
        <p className="font-semibold text-accent">{role.title}</p>
        <span className="text-sm font-medium text-muted">{role.dates}</span>
      </div>
      <ul data-bullets className="mt-3 max-w-[860px] list-disc space-y-1.5 pl-5 leading-relaxed text-body">
        {shown.map((b) => (
          <li key={b.slice(0, 30)}>{b}</li>
        ))}
      </ul>
      {role.bullets.length > limit && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-2 text-sm font-bold text-accent hover:text-accentDark"
        >
          {open ? 'Show fewer' : `Show all ${role.bullets.length} points`}
        </button>
      )}
    </div>
  )
}

export default function ExperienceSection() {
  const copy = sectionCopy.experience
  return (
    <section id="experience" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={copy.intro} path="/experience" />
        <ol className="relative pl-9 before:absolute before:bottom-2 before:left-[9px] before:top-2 before:w-0.5 before:bg-line">
          {experience.map((job) => {
            const id = `job-${slugify(job.company)}`
            return (
              <li key={job.company} className="relative mb-11 last:mb-0" data-reveal>
                <span
                  aria-hidden="true"
                  className="absolute -left-[33px] top-[7px] h-3.5 w-3.5 rounded-full border-[3px] border-accent bg-white"
                />
                <article aria-labelledby={id}>
                  <h3 id={id} className="text-[21px] font-bold text-ink">{job.company}</h3>
                  <div className="mt-1 space-y-5">
                    {job.roles.map((role) => (
                      <Role key={role.title} role={role} />
                    ))}
                  </div>
                  {job.skills && (
                    <ul aria-label={`${job.company} skills`} className="mt-4 flex flex-wrap gap-1.5">
                      {job.skills.map((s) => (
                        <li key={s} className={`${chip} px-3 py-1 text-xs font-semibold`}>{s}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
