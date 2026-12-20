export function motionAllowed() {
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

// 'instant' rather than 'auto': auto would follow the CSS smooth scrolling and
// play a long scroll through the page when a section address is opened.
function behavior(smooth) {
  return smooth && motionAllowed() ? 'smooth' : 'instant'
}

// Scrolls to a section or anchor by id. Returns false when it is not on the page.
export function scrollToSection(id, smooth) {
  const el = document.getElementById(id)
  if (!el) return false
  el.scrollIntoView({ behavior: behavior(smooth), block: 'start' })
  return true
}

export function scrollToTop(smooth) {
  window.scrollTo({ top: 0, behavior: behavior(smooth) })
}
