import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  interactive?: boolean
  padding?: 'none' | 'sm' | 'md' | 'lg'
}
const pad = { none: '', sm: 'p-3', md: 'p-4', lg: 'p-6' }

export function Card({ interactive, padding = 'md', className, onClick, ...rest }: CardProps) {
  const clickable = interactive || !!onClick
  return (
    <div
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={clickable ? (e) => { if ((e.key === 'Enter' || e.key === ' ') && onClick) { e.preventDefault(); onClick(e as never) } } : undefined}
      className={cn(
        'rounded-lg border border-border bg-sidebar',
        clickable && 'cursor-pointer transition-colors duration-hover hover:bg-surface-2',
        pad[padding], className,
      )}
      {...rest}
    />
  )
}
