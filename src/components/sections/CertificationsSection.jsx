import { HiAcademicCap } from 'react-icons/hi'
import SectionHeader from '../layout/SectionHeader'
import { certifications } from '../../data/certifications'
import { education } from '../../data/education'
import { sectionCopy } from '../../data/sectionCopy'
import { card, cardLift } from '../ui'

function mark(title) {
  if (title.includes('Data Engineer')) return 'DE'
  if (title.includes('Databricks') && title.includes('Data Analyst')) return 'DA'
  if (title.includes('Tableau')) return 'TB'
  if (title.includes('Power BI')) return 'PBI'
  if (title.includes('Azure')) return 'AZ'
  return title.slice(0, 2).toUpperCase()
}

function CertCard({ cert }) {
  return (
    <a
      href={cert.verifyLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`${card} ${cardLift} flex flex-col items-center px-4 py-6 text-center`}
      data-reveal
    >
      <div className="mb-3 grid h-[52px] w-[52px] place-items-center rounded-[14px] bg-tint font-extrabold text-accent">
        <span data-testid="cert-mark">{mark(cert.title)}</span>
      </div>
      <b className="text-[14.5px] leading-snug text-ink">{cert.title}</b>
      <span className="mt-1 text-xs text-muted">{cert.issuer}</span>
      <span className="mt-2 text-[13px] font-semibold text-accent">Verify ↗</span>
    </a>
  )
}

export default function CertificationsSection() {
  const copy = sectionCopy.certifications
  return (
    <section id="certifications" className="bg-band py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={copy.intro} path="/certifications" />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {certifications.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
        <h3 id="education" className="mb-5 mt-14 text-2xl font-extrabold tracking-tight text-ink" data-reveal>
          {sectionCopy.education.title}
        </h3>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
          {education.map((edu) => (
            <div key={edu.institution} className="flex gap-4" data-reveal>
              <div className="grid h-11 w-11 flex-none place-items-center rounded-xl bg-white text-accent shadow-card">
                <HiAcademicCap size={22} />
              </div>
              <div>
                <h4 className="font-bold text-ink">{edu.institution}</h4>
                <p className="text-sm font-semibold text-accent">{edu.degree}</p>
                <p className="text-sm text-body">{edu.field}</p>
                <p className="mt-1 text-xs text-muted">{edu.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
