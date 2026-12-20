import SectionHeader from '../layout/SectionHeader'
import { CapIcon } from '../icons'
import { education } from '../../data/education'
import { sectionCopy } from '../../data/sectionCopy'
import { card, container } from '../ui'

export default function EducationSection() {
  const copy = sectionCopy.education
  return (
    <section id="education" className="py-20 sm:py-24">
      <div className={container}>
        <SectionHeader kicker={copy.kicker} title={copy.title} />
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {education.map((edu) => (
            <article key={edu.institution} className={`${card} flex gap-4 p-6`} data-reveal>
              <div className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-tint text-accent">
                <CapIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-ink">{edu.institution}</h3>
                <p className="mt-1 text-[15px] font-bold text-accent">{edu.degree}</p>
                <p className="text-[15px] text-body">{edu.field}</p>
                {edu.fullName !== edu.institution && <p className="mt-0.5 text-sm text-muted">{edu.fullName}</p>}
                <span className="mt-3 inline-block rounded-full border border-line bg-band px-3 py-0.5 text-xs font-semibold text-body">
                  {edu.period}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
