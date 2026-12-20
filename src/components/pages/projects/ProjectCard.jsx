import { useCallback, useState } from 'react'
import { panel } from '../../ui'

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
      className={`${panel} flex cursor-pointer flex-col overflow-hidden hover:border-accent`}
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
        <div className="h-40 sm:h-48 overflow-hidden border-b border-line bg-page">
          {imgError ? (
            <div data-testid="thumb-fallback" className="flex h-full items-center justify-center">
              <div className="h-14 w-14 rounded-2xl border-2 border-line" />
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
          <h2 className="mb-2 text-base font-semibold text-ink">{project.title}</h2>
          <p className="line-clamp-2 text-sm text-muted">{project.description}</p>
        </div>
      </button>
      <div className="mt-auto flex flex-wrap items-center gap-1.5 px-5 pb-5 pt-4">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded bg-page px-2 py-0.5 text-xs text-body">
            {tag}
          </span>
        ))}
        {project.projectLink ? (
          <a
            href={project.projectLink}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="ml-auto shrink-0 rounded-lg bg-accent px-3 py-1 text-xs font-semibold text-white hover:bg-chip-ink"
          >
            View Project ↗
          </a>
        ) : (
          <span className="ml-auto shrink-0 rounded-lg bg-page px-3 py-1 text-xs font-semibold text-muted">Coming Soon</span>
        )}
      </div>
    </article>
  )
}
