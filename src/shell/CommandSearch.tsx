import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Search } from 'lucide-react'
import { navItems } from '@/router/nav.config'
import { useNav } from '@/router/useNav'
import { cn } from '@/ui'

/** Ctrl+K palette. Currently searches pages; later threads may register more sources. */
export function CommandSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { go } = useNav()
  const [q, setQ] = useState('')
  const [idx, setIdx] = useState(0)
  const input = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const s = q.trim().toLowerCase()
    return s ? navItems.filter((i) => (i.label + ' ' + (i.keywords ?? '')).toLowerCase().includes(s)) : navItems
  }, [q])

  useEffect(() => { if (open) { setQ(''); setIdx(0); setTimeout(() => input.current?.focus(), 0) } }, [open])
  useEffect(() => setIdx(0), [q])
  if (!open) return null

  const choose = (path: string) => { onClose(); go(path) }
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setIdx((i) => Math.min(i + 1, results.length - 1)) }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setIdx((i) => Math.max(i - 1, 0)) }
    else if (e.key === 'Enter' && results[idx]) choose(results[idx].path)
    else if (e.key === 'Escape') { e.stopPropagation(); onClose() }
  }

  return createPortal(
    <div className="fixed inset-0 z-[70] flex items-start justify-center p-4 pt-[12vh]">
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />
      <div role="dialog" aria-modal="true" aria-label="Search" className="pop-enter relative w-full max-w-xl overflow-hidden rounded-lg border border-border bg-sidebar shadow-pop">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search size={18} className="text-text-2" />
          <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} placeholder="Go to…" aria-label="Search pages" className="h-12 flex-1 bg-transparent text-base text-text placeholder:text-text-2 focus:outline-none" />
        </div>
        <ul role="listbox" className="max-h-80 overflow-y-auto p-1">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-text-2">No matches</li>}
          {results.map((r, i) => {
            const Icon = r.icon
            return (
              <li key={r.id} role="option" aria-selected={i === idx}>
                <button onMouseEnter={() => setIdx(i)} onClick={() => choose(r.path)} className={cn('flex h-11 w-full items-center gap-3 rounded-md px-3 text-left text-sm', i === idx && 'bg-surface-2')}>
                  <Icon size={18} className="text-text-2" />{r.label}<span className="ml-auto font-mono text-xs text-text-2">{r.path}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>,
    document.body,
  )
}
