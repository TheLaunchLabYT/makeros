import type { ReactNode } from 'react'

export interface EmptyStateProps { icon?: ReactNode; title: string; description?: string; action?: ReactNode }

export function EmptyState({ icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      {icon && <div className="text-text-2">{icon}</div>}
      <h3 className="font-serif text-xl">{title}</h3>
      {description && <p className="max-w-sm text-sm text-text-2">{description}</p>}
      {action}
    </div>
  )
}
