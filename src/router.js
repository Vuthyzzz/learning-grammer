import { useEffect, useState } from 'react'

/**
 * Tiny hash-based router (no extra dependencies).
 * Examples: "#/" -> "/", "#/course/twelve-tenses" -> "/course/twelve-tenses"
 */
export function currentPath() {
  const hash = window.location.hash.replace(/^#/, '')
  if (!hash || hash === '/') return '/'
  return hash.startsWith('/') ? hash : `/${hash}`
}

export function navigate(to) {
  window.location.hash = to
}

export function useRoute() {
  const [path, setPath] = useState(currentPath)

  useEffect(() => {
    const onHashChange = () => setPath(currentPath())
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return path
}

/** True when `path` is the active route ("/" only matches exactly). */
export function isActive(path, to) {
  if (to === '/') return path === '/'
  return path === to || path.startsWith(`${to}/`)
}
