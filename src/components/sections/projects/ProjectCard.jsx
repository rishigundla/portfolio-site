import { useCallback, useState } from 'react'
import { card, cardLift } from '../../ui'
import { EyeIcon } from '../../icons'
import ToolLogo from '../../ToolLogo'
import { thumbFor } from '../../../site/logos'
import ProjectLinkButton from './ProjectLinkButton'

export default function ProjectCard({ project, onOpen }) {
  const [imgError, setImgError] = useState(false)
  // An image that failed before hydration fired its error event before React
  // was listening, so check its state when the element is attached.
  const imgRef = useCallback((img) => {
    if (img && img.complete && img.naturalWidth === 0) setImgError(true)
  }, [])
  return (
    <article
      onClick={onOpen}
      className={`${card} ${cardLift} group flex cursor-pointer flex-col overflow-hidden`}
    >
      <button
        type="button"
        aria-label={`View details of ${project.title}`}
        onClick={(e) => {
          e.stopPropagation()
          onOpen()
        }}
        className="relative block aspect-video overflow-hidden bg-band text-left focus-visible:outline-none"
      >
        {imgError ? (
          <div data-testid="thumb-fallback" className="flex h-full items-center justify-center">
            <div className="h-14 w-14 rounded-2xl border-2 border-line bg-white" />
          </div>
        ) : (
          <img
            ref={imgRef}
            src={thumbFor(project)}
            alt={project.title}
            loading="lazy"
            width="800"
            height="450"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-top motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03]"
          />
        )}
        <span
          data-testid="thumb-overlay"
          className="absolute inset-0 grid place-items-center bg-[rgba(14,23,38,.55)] opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 motion-safe:transition-opacity"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-2 text-[13px] font-bold text-ink">
            <EyeIcon className="h-4 w-4" />
            View details
          </span>
        </span>
      </button>
      <div className="px-5 pt-4">
        <h3 className="text-[17.5px] font-bold text-ink">{project.title}</h3>
        <ul aria-label="Tools" className="mb-2.5 mt-2 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-band py-[3px] pl-1.5 pr-2.5 text-xs font-semibold text-ink"
            >
              <ToolLogo name={tag} />
              {tag}
            </li>
          ))}
        </ul>
        <p className="line-clamp-2 text-[14.5px] text-body">{project.description}</p>
      </div>
      <div className="mt-auto px-5 pb-5 pt-4">
        <ProjectLinkButton url={project.projectLink} />
      </div>
    </article>
  )
}
