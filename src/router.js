import { useSyncExternalStore } from 'react'

// Tiny History-API router: four pages do not need a routing library.
const listeners = new Set()

function subscribe(fn) {
  listeners.add(fn)
  window.addEventListener('popstate', fn)
  return () => {
    listeners.delete(fn)
    window.removeEventListener('popstate', fn)
  }
}

export function navigate(to) {
  if (to === window.location.pathname) return
  window.history.pushState({}, '', to)
  window.scrollTo({ top: 0 })
  listeners.forEach((fn) => fn())
}

export function usePath() {
  return useSyncExternalStore(subscribe, () => window.location.pathname)
}
