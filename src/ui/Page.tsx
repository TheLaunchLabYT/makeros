import type { ReactNode } from 'react'
import { cn } from './cn'

export interface PageHeaderProps { title: string; subtitle?: string; actions?: ReactNode }
export function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h1 className="font-serif text-3xl leading-tight">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-text-2">{subtitle}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  )
}

export interface PageProps {
  title?: string
  subtitle?: string
  actions?: ReactNode
  width?: 'narrow' | 'wide' | 'full'
  children?: ReactNode
  className?: string
}
const widths = { narrow: 'max-w-2xl', wide: 'max-w-6xl', full: 'max-w-none' }

/** Standard scroll container + serif title. Pages never render their own global nav. */
export function Page({ title, subtitle, actions, width = 'wide', children, className }: PageProps) {
  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      <div className={cn('mx-auto w-full px-6 py-8 md:px-10', widths[width], className)}>
        {title && <PageHeader title={title} subtitle={subtitle} actions={actions} />}
        {children}
      </div>
    </div>
  )
}
