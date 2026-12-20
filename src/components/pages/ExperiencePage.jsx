import { useState } from 'react'
import PageHeader from '../layout/PageHeader'
import { experience } from '../../data/experience'
import { slugify } from '../../site/slug'
import { chip, panel } from '../ui'

function Role({ role }) {
  const limit = role.visible === 'all' ? role.bullets.length : role.visible
  const [open, setOpen] = useState(false)
  const shown = open ? role.bullets : role.bullets.slice(0, limit)
  const hidden = role.bullets.length > limit
  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="font-semibold text-accent">{role.title}</h3>
        <span className="text-sm text-muted">{role.dates}</span>
      </div>
      <ul data-bullets className="mt-2 list-disc space-y-1 pl-5 text-[15px] leading-relaxed text-body">
        {shown.map((b) => (
          <li key={b.slice(0, 30)}>{b}</li>
        ))}
      </ul>
      {hidden && (
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="mt-2 text-sm font-semibold text-accent hover:text-chip-ink"
        >
          {open ? 'Show fewer' : `Show all ${role.bullets.length} points`}
        </button>
      )}
    </div>
  )
}

export default function ExperiencePage({ route }) {
  return (
    <>
      <PageHeader title="Experience" intro={route.intro} />
      <ol className="relative space-y-4 pl-8 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-0.5 before:bg-line">
        {experience.map((job, i) => {
          const id = `job-${slugify(job.company)}`
          return (
            <li key={job.company} className="relative">
              <span
                aria-hidden="true"
                className={`absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-[3px] bg-panel ${i === 0 ? 'border-accent' : 'border-[#94a3b8]'}`}
              />
              <article aria-labelledby={id} className={`${panel} p-5 sm:p-6`}>
                <h2 id={id} className="text-lg font-bold text-ink">{job.company}</h2>
                <div className="mt-2 space-y-4">
                  {job.roles.map((role) => (
                    <Role key={role.title} role={role} />
                  ))}
                </div>
                {job.skills && (
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {job.skills.map((s) => (
                      <li key={s} className={`${chip} px-2.5 py-0.5 text-xs`}>{s}</li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          )
        })}
      </ol>
    </>
  )
}
