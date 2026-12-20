import { useState } from 'react'
import { HiAcademicCap, HiShieldCheck } from 'react-icons/hi'
import PageHeader from '../layout/PageHeader'
import { certifications } from '../../data/certifications'
import { education } from '../../data/education'
import { panel } from '../ui'

function CertCard({ cert }) {
  const [imgError, setImgError] = useState(false)
  return (
    <a
      href={cert.verifyLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`${panel} block p-6 text-center hover:border-accent`}
    >
      <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center overflow-hidden rounded-xl bg-page">
        {imgError ? (
          <HiShieldCheck size={40} className="text-accent" />
        ) : (
          <img
            src={cert.badgeImage}
            alt={`${cert.title} badge`}
            onError={() => setImgError(true)}
            className="h-full w-full object-contain p-1"
          />
        )}
      </div>
      <h3 className="mb-1 text-sm font-semibold text-ink">{cert.title}</h3>
      <p className="text-xs text-muted">{cert.issuer}</p>
      <span className="mt-3 inline-block text-xs font-semibold text-accent">Verify ↗</span>
    </a>
  )
}

export default function CertificationsPage({ route }) {
  return (
    <>
      <PageHeader title="Certifications and Education" intro={route.intro} />
      <section aria-labelledby="certifications" className="mb-10">
        <h2 id="certifications" className="mb-4 text-xl font-bold text-ink">Certifications</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </section>
      <section id="education" aria-labelledby="education-heading">
        <h2 id="education-heading" className="mb-4 text-xl font-bold text-ink">Education</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {education.map((edu) => (
            <div key={edu.institution} className={`${panel} p-6`}>
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-chip-bg">
                <HiAcademicCap size={20} className="text-accent" />
              </div>
              <h3 className="mb-1 text-base font-semibold text-ink">{edu.institution}</h3>
              <p className="mb-1 text-sm text-accent">{edu.degree}</p>
              <p className="mb-2 text-sm text-body">{edu.field}</p>
              <p className="text-xs text-muted">{edu.period}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
