import type { ComponentType, LazyExoticComponent } from 'react'

export interface RouteDef {
  /** absolute HashRouter path, e.g. '/spotify/album/:id' */
  path: string
  Component: LazyExoticComponent<ComponentType>
}
