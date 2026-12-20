export function motionAllowed() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// Scrolls to a section or anchor by id. Returns false when it is not on the page.
export function scrollToSection(id, smooth) {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: smooth && motionAllowed() ? 'smooth' : 'auto', block: 'start' })
  return true
}
