import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface ScrollerProps extends HTMLAttributes<HTMLDivElement> {
  axis?: 'y' | 'x'
  hideScrollbar?: boolean
}

/** Scroll container with touch momentum + contained overscroll. */
export function Scroller({ axis = 'y', hideScrollbar, className, ...rest }: ScrollerProps) {
  return (
    <div
      className={cn(
        axis === 'y' ? 'overflow-y-auto overflow-x-hidden' : 'overflow-x-auto overflow-y-hidden flex',
        'overscroll-contain min-h-0 min-w-0', hideScrollbar && 'no-scrollbar', className,
      )}
      style={{ WebkitOverflowScrolling: 'touch' }}
      {...rest}
    />
  )
}
