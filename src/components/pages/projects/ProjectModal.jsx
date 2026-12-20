import { useEffect, useRef } from 'react'
import { panel } from '../../ui'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)
  const dialogRef = useRef(null)
  const titleId = `project-title-${project.slug}`

  // Focus moves into the dialog on open, Tab stays inside it, and focus
  // returns to whatever opened it (the card button) on close.
  useEffect(() => {
    const opener = document.activeElement
    closeRef.current?.focus()
    return () => {
      if (opener instanceof HTMLElement && opener.isConnected) opener.focus()
    }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
        return
      }
      if (e.key !== 'Tab' || !dialogRef.current) return
      const items = dialogRef.current.querySelectorAll('a[href], button:not([disabled])')
      const first = items[0]
      const last = items[items.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8">
      <div data-testid="modal-backdrop" onClick={onClose} className="absolute inset-0 bg-ink/50" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`${panel} relative z-10 max-h-[80vh] w-full max-w-2xl overflow-y-auto p-6 sm:p-8`}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-4 top-4 rounded p-2 text-muted hover:text-accent"
        >
          ✕
        </button>
        <div className="mb-6 h-1 w-12 rounded-full bg-accent" />
        <h2 id={titleId} className="mb-2 pr-8 text-2xl font-bold text-ink">{project.title}</h2>
        <p className="mb-6 text-body">{project.description}</p>
        <div className="space-y-5">
          {['problem', 'approach', 'impact'].map((key) =>
            project[key] ? (
              <section key={key}>
                <h3 className="mb-2 text-xs font-semibold uppercase tracking-wider text-accent">
                  {key[0].toUpperCase() + key.slice(1)}
                </h3>
                <p className="text-sm leading-relaxed text-body">{project[key]}</p>
              </section>
            ) : null,
          )}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-6">
          {project.projectLink && (
            <a
              href={project.projectLink}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-chip-ink"
            >
              View Project ↗
            </a>
          )}
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full border border-line px-3 py-1 text-xs text-body">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
