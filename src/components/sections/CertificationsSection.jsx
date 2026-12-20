import SectionHeader from '../layout/SectionHeader'
import { certifications } from '../../data/certifications'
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
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={copy.intro} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
          {certifications.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  )
}
