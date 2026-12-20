import CopyLinkButton from './CopyLinkButton'
import { kicker as kickerClass } from '../ui'

export default function SectionHeader({ kicker, title, intro, path }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-4" data-reveal>
      <div className="max-w-3xl">
        {kicker && <div className={kickerClass}>{kicker}</div>}
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[38px]">{title}</h2>
        {intro && <p className="mt-3 text-[17px] leading-relaxed text-body">{intro}</p>}
      </div>
      {path && <CopyLinkButton path={path} />}
    </div>
  )
}
