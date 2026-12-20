import SectionHeader from '../layout/SectionHeader'
import { certifications } from '../../data/certifications'
import { sectionCopy } from '../../data/sectionCopy'
import { card, cardLift, container } from '../ui'

// Brand tints: the corner circle and the badge tile behind each badge image.
const BRAND = {
  databricks: { circle: 'bg-[rgba(255,54,33,.06)]', tile: 'bg-[#fff3f1]' },
  tableau: { circle: 'bg-[rgba(233,118,39,.09)]', tile: 'bg-[#fdf3ec]' },
  'power-bi': { circle: 'bg-[rgba(242,200,17,.14)]', tile: 'bg-[#fdf9e6]' },
  azure: { circle: 'bg-[rgba(0,120,212,.09)]', tile: 'bg-[#eef5fc]' },
}

function CertCard({ cert, featured }) {
  const brand = BRAND[cert.brand]
  return (
    <a
      href={cert.verifyLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cert.title}, verify credential`}
      className={`${card} ${cardLift} relative flex items-center overflow-hidden ${
        featured ? 'gap-[18px] px-[22px] py-5' : 'gap-3.5 px-[18px] py-4'
      }`}
      data-reveal
    >
      <span
        data-brand={cert.brand}
        aria-hidden="true"
        className={`absolute rounded-full ${brand.circle} ${
          featured ? '-right-10 -top-10 h-[150px] w-[150px]' : '-right-[30px] -top-[30px] h-[110px] w-[110px]'
        }`}
      />
      <span
        className={`relative grid flex-none place-items-center ${brand.tile} ${
          featured ? 'h-20 w-20 rounded-[20px]' : 'h-[60px] w-[60px] rounded-2xl'
        }`}
      >
        <img
          src={cert.badgeImage}
          alt={`${cert.title} badge`}
          className={`object-contain ${featured ? 'h-[54px] w-[54px]' : 'h-[46px] w-[46px]'}`}
        />
      </span>
      <span className="relative min-w-0">
        <span className="block text-[11px] font-bold uppercase tracking-[0.06em] text-muted">{cert.issuerLabel}</span>
        <span
          className={`mt-1 line-clamp-2 font-bold leading-snug text-ink ${featured ? 'text-[17px]' : 'text-[15px]'}`}
        >
          {cert.shortName}
        </span>
        <span className={`mt-1.5 block font-bold text-accent ${featured ? 'text-[13px]' : 'text-xs'}`}>
          {featured ? 'Verify credential ↗' : 'Verify ↗'}
        </span>
      </span>
    </a>
  )
}

export default function CertificationsSection() {
  const copy = sectionCopy.certifications
  const featured = certifications.filter((c) => c.featured)
  const rest = certifications.filter((c) => !c.featured)
  return (
    <section id="certifications" className="bg-band py-20 sm:py-24">
      <div className={container}>
        <SectionHeader kicker={copy.kicker} title={copy.title} intro={copy.intro} />
        <div className="mb-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {featured.map((cert) => (
            <CertCard key={cert.title} cert={cert} featured />
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  )
}
