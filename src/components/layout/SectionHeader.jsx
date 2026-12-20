import { kicker as kickerClass } from '../ui'

export default function SectionHeader({ kicker, title, intro }) {
  return (
    <div className="mb-9 max-w-3xl" data-reveal>
      {kicker && <div className={kickerClass}>{kicker}</div>}
      <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-ink sm:text-[38px]">{title}</h2>
      {intro && <p className="mt-3 text-[17px] leading-relaxed text-body">{intro}</p>}
    </div>
  )
}
