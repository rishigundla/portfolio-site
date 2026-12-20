import '@testing-library/jest-dom/vitest'

if (typeof window !== 'undefined') {
  window.scrollTo = () => {}
  // jsdom has no scrollIntoView. Tests that check scrolling replace this with a spy.
  Element.prototype.scrollIntoView = () => {}
}
