import { useState, type ReactNode } from 'react'

export interface TooltipProps { label: string; children: ReactNode; side?: 'right' | 'top' | 'bottom' }

/** Hover/focus hint for pointer users. Never the only place information lives (touch has no hover). */
export function Tooltip({ label, children, side = 'top' }: TooltipProps) {
  const [open, setOpen] = useState(false)
  const pos = side === 'right' ? 'left-full top-1/2 -translate-y-1/2 ml-2' : side === 'bottom' ? 'top-full left-1/2 -translate-x-1/2 mt-2' : 'bottom-full left-1/2 -translate-x-1/2 mb-2'
  return (
    <span className="relative inline-flex" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)} onFocus={() => setOpen(true)} onBlur={() => setOpen(false)}>
      {children}
      {open && (
        <span role="tooltip" className={`pointer-events-none absolute z-50 whitespace-nowrap rounded-sm bg-surface-3 px-2 py-1 text-xs text-text shadow-pop ${pos}`}>
          {label}
        </span>
      )}
    </span>
  )
}
