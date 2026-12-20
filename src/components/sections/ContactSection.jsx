import { profile } from '../../data/profile'
import { sectionCopy } from '../../data/sectionCopy'
import CopyLinkButton from '../layout/CopyLinkButton'

const external = { target: '_blank', rel: 'noopener noreferrer' }
const white = 'inline-flex items-center rounded-btn bg-white px-5 py-3 text-sm font-bold text-ink hover:bg-tint'

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1140px] px-5 sm:px-8">
        <div
          className="flex flex-wrap items-center justify-between gap-8 rounded-[28px] bg-gradient-to-br from-accent to-accentDark px-8 py-12 text-white sm:px-14 sm:py-14"
          data-reveal
        >
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-[38px]">{sectionCopy.contact.title}</h2>
            <p className="mt-2">
              <a href={`mailto:${profile.email}`} className="text-lg font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white">
                {profile.email}
              </a>
            </p>
            <ul className="mt-3 flex flex-wrap gap-5 text-sm text-white/85">
              <li><a href={profile.linkedin} className="hover:text-white" {...external}>LinkedIn ↗</a></li>
              <li><a href={profile.github} className="hover:text-white" {...external}>GitHub ↗</a></li>
              <li><a href={profile.tableauPublic} className="hover:text-white" {...external}>Tableau Public ↗</a></li>
            </ul>
          </div>
          <div className="flex flex-wrap items-start gap-2.5">
            <a href={`mailto:${profile.email}`} className={white}>Email me</a>
            <a href={profile.resume} className={white} {...external}>Download resume</a>
            <CopyLinkButton path="/contact" />
          </div>
        </div>
      </div>
    </section>
  )
}
