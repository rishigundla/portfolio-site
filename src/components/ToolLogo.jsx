import { logoFor } from '../site/logos'
import { DatabaseIcon } from './icons'

// Official logo for a tool name, or the database symbol for SQL and others
// without a company logo. Decorative: the tool name is always shown beside it.
export default function ToolLogo({ name, className = 'h-[13px] w-[13px]' }) {
  const src = logoFor(name)
  if (src) return <img src={src} alt="" className={className} />
  return <DatabaseIcon className={`${className} text-accent`} />
}
