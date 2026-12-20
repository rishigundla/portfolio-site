import { useCallback, useState } from 'react'
import { card, cardLift } from '../../ui'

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
      className={`${card} ${cardLift} flex cursor-pointer flex-col overflow-hidden`}
    >
      <button
        type="button"
        aria-label={`View details of ${project.title}`}
        onClick={(e) => {
          e.stopPropagation()
          onOpen()
        }}
        className="text-left"
      >
        <div className="aspect-[16/10] overflow-hidden bg-band">
          {imgError ? (
            <div data-testid="thumb-fallback" className="flex h-full items-center justify-center">
              <div className="h-14 w-14 rounded-2xl border-2 border-line bg-white" />
            </div>
          ) : (
            <img
              ref={imgRef}
              src={project.thumbnail}
              alt={project.title}
              loading="lazy"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-top"
            />
          )}
        </div>
        <div className="px-5 pt-4">
          <h3 className="mb-1.5 text-[17.5px] font-bold text-ink">{project.title}</h3>
          <p className="line-clamp-2 text-[14.5px] text-body">{project.description}</p>
        </div>
      </button>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 px-5 pb-5 pt-4">
        {project.tags.map((tag) => (
          <span key={tag} className="text-xs font-bold uppercase tracking-[0.06em] text-accent">
            {tag}
          </span>
        ))}
        {project.projectLink ? (
          <a
            href={project.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto shrink-0 rounded-btn bg-accent px-3 py-1.5 text-xs font-bold text-white hover:bg-accentDark"
          >
            View Project ↗
          </a>
        ) : (
          <span className="ml-auto shrink-0 rounded-btn bg-band px-3 py-1.5 text-xs font-bold text-muted">Coming Soon</span>
        )}
      </div>
    </article>
  )
}
