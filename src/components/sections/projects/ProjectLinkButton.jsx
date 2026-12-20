import { LINK_LABEL, linkKind } from '../../../site/projectLink'
import { LOGO } from '../../../site/logos'
import { ChartIcon, ExternalIcon } from '../../icons'

const base =
  'flex w-full items-center justify-center gap-2 rounded-[10px] border py-2.5 text-[13px] font-bold'

// The hover stays light (tint background, accent border, dark teal text), so
// the official logo keeps its colors and the line icons follow the text.
const link = `${base} border-line bg-white text-ink hover:border-accent hover:bg-tint hover:text-accentDark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent motion-safe:transition-colors`

const ICON = {
  github: <img src={LOGO.github} alt="" width="15" height="15" className="h-[15px] w-[15px]" />,
  dashboard: <ChartIcon className="h-[15px] w-[15px]" />,
  external: <ExternalIcon className="h-[15px] w-[15px]" />,
}

export default function ProjectLinkButton({ url, className = '' }) {
  const kind = linkKind(url)
  if (kind === 'none') {
    return <span className={`${base} ${className} border-line bg-band text-muted`}>Coming soon</span>
  }
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className={`${link} ${className}`}
    >
      {ICON[kind]}
      {LINK_LABEL[kind]} ↗
    </a>
  )
}
