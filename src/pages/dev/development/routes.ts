import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T4 AI+Dev. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/dev', Component: Page },
  { path: '/dev/session/:id', Component: Page },
]
