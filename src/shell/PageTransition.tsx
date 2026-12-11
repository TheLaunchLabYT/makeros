import { Suspense, type ReactNode } from 'react'
import { useLocation } from 'react-router-dom'

/** 250ms fade/slide on route change (CSS only). Lazy pages suspend inside. */
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  return (
    <div key={pathname} className="page-enter h-full min-h-0">
      <Suspense fallback={<div className="p-10 text-sm text-text-2">Loading…</div>}>{children}</Suspense>
    </div>
  )
}
