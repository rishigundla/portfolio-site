import { useEffect } from 'react'

// Keeps the tab title and description in step with client side navigation.
export function usePageMeta(route) {
  useEffect(() => {
    document.title = route ? route.title : 'Page not found | Rishikesh Gundla'
    if (!route) return
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.setAttribute('name', 'description')
      document.head.appendChild(meta)
    }
    meta.setAttribute('content', route.description)
  }, [route])
}
