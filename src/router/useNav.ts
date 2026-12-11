import { useCallback } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { navForPath, navItems, navSections } from './nav.config'

/** Navigation helper for pages and shell. */
export function useNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const go = useCallback((path: string, state?: unknown) => navigate(path, { state }), [navigate])
  return {
    pathname,
    current: navForPath(pathname),
    sections: navSections,
    items: navItems,
    go,
    back: useCallback(() => navigate(-1), [navigate]),
    isActive: (path: string) => navForPath(pathname)?.path === path,
  }
}
