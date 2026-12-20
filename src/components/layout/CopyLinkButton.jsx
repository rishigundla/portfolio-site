import { useEffect, useRef, useState } from 'react'

const LABELS = { idle: 'Copy link', copied: 'Link copied', failed: 'Copy failed' }

// Copies the address of a section (path) or, without a path, the current address.
export default function CopyLinkButton({ path }) {
  const [state, setState] = useState('idle')
  const [href, setHref] = useState('')
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    const url = path ? `${window.location.origin}${path}` : window.location.href
    setHref(url)
    try {
      if (!navigator.clipboard) throw new Error('Clipboard unavailable')
      await navigator.clipboard.writeText(url)
      setState('copied')
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setState('idle'), 2000)
    } catch {
      setState('failed')
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      <button
        type="button"
        onClick={copy}
        className="rounded-btn border border-line bg-white px-3 py-2 text-sm font-semibold text-body hover:border-accent hover:text-accent"
      >
        {LABELS[state]}
      </button>
      {state === 'failed' && (
        <input
          readOnly
          aria-label="Page address"
          value={href}
          onFocus={(e) => e.target.select()}
          className="w-72 max-w-full rounded-md border border-line bg-white px-2 py-1 text-xs text-body"
        />
      )}
    </div>
  )
}
