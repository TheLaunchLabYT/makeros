import { useEffect, useRef, useState, type ReactNode } from 'react'
import { cn } from './cn'

export interface MenuItem {
  label: string
  icon?: ReactNode
  onSelect: () => void
  danger?: boolean
  disabled?: boolean
}
export interface MenuProps {
  trigger: (props: { open: boolean; toggle: () => void }) => ReactNode
  items: MenuItem[]
  align?: 'start' | 'end'
  /** open upward (for menus near the bottom of the screen) */
  up?: boolean
}

/** Click-to-open menu (works on touch). Closes on outside click, Esc, selection. */
export function Menu({ trigger, items, align = 'start', up }: MenuProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false) } }
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('keydown', onKey, true)
    return () => { window.removeEventListener('pointerdown', onDown); window.removeEventListener('keydown', onKey, true) }
  }, [open])
  return (
    <div ref={ref} className="relative inline-block">
      {trigger({ open, toggle: () => setOpen((o) => !o) })}
      {open && (
        <div role="menu" className={cn('pop-enter absolute z-50 min-w-[200px] rounded-lg border border-border bg-surface-2 p-1 shadow-pop', align === 'end' ? 'right-0' : 'left-0', up ? 'bottom-full mb-2' : 'top-full mt-2')}>
          {items.map((it) => (
            <button
              key={it.label} role="menuitem" disabled={it.disabled}
              onClick={() => { setOpen(false); it.onSelect() }}
              className={cn('flex h-10 w-full items-center gap-3 rounded-sm px-3 text-left text-sm transition-colors duration-hover hover:bg-surface-3 disabled:opacity-50', it.danger && 'text-danger')}
            >
              {it.icon}{it.label}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
