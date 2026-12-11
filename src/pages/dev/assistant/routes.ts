import { lazy } from 'react'
import type { RouteDef } from '@/router/types'

const Page = lazy(() => import('./Page'))

/** Imported by src/router/routes.tsx. Owner: T4 AI+Dev. Add sub-pages here (lazy) as you build them. */
export const routes: RouteDef[] = [
  { path: '/assistant', Component: Page },
  { path: '/assistant/:convId', Component: Page },
]
