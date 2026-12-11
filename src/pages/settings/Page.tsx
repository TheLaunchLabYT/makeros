import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Input, SimulatedTag, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { SECTIONS } from './sections'

/** Settings: modal-style two-pane (nav + search | content). All prefs persist via usePrefs. */
export default function Page() {
  const { section } = useParams()
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const active = SECTIONS.find((s) => s.id === section) ?? SECTIONS[0]
  const query = q.trim().toLowerCase()
  const visible = useMemo(
    () => (query ? SECTIONS.filter((s) => `${s.label} ${s.keywords}`.toLowerCase().includes(query)) : SECTIONS),
    [query],
  )
  const shown = query ? visible : [active]

  return (
    <div className="h-full min-h-0 p-3 md:p-6">
      <div className="mx-auto flex h-full min-h-0 max-w-5xl flex-col overflow-hidden rounded-lg border border-border bg-sidebar md:flex-row">
        <nav aria-label="Settings sections" className="flex shrink-0 flex-col gap-2 border-b border-border p-3 md:w-[240px] md:border-b-0 md:border-r">
          <h1 className="px-2 pt-1 font-serif text-xl">Settings</h1>
          <Input icon={<Search size={16} />} placeholder="Search settings" aria-label="Search settings" value={q} onChange={(e) => setQ(e.target.value)} />
          <ul className="flex gap-1 overflow-x-auto no-scrollbar md:flex-1 md:flex-col md:overflow-y-auto md:overflow-x-visible">
            {visible.map((s) => (
              <li key={s.id} className="shrink-0">
                <button
                  type="button" aria-current={!query && s.id === active.id ? 'page' : undefined}
                  onClick={() => { setQ(''); navigate(`/settings/${s.id}`) }}
                  className={cn('flex h-10 w-full items-center rounded-md px-3 text-left text-sm transition-colors duration-hover whitespace-nowrap',
                    !query && s.id === active.id ? 'bg-surface-3 font-medium text-text' : 'text-text-2 hover:bg-surface-2 hover:text-text')}
                >{s.label}</button>
              </li>
            ))}
            {visible.length === 0 && <li className="px-3 py-2 text-sm text-text-2">No matches</li>}
          </ul>
        </nav>
        <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 md:p-8">
          {shown.length === 0 && <p className="text-sm text-text-2">Nothing matches &ldquo;{q}&rdquo;.</p>}
          {shown.map((s) => (
            <section key={s.id} aria-labelledby={`set-${s.id}`} className="mb-10 last:mb-0">
              <div className="mb-4 flex items-center gap-3">
                <h2 id={`set-${s.id}`} className="font-serif text-2xl">{s.label}</h2>
                {s.simulated && <SimulatedTag />}
              </div>
              {s.render()}
            </section>
          ))}
          <div className="mt-8 flex justify-end"><ClawdSlot state="idle" size={44} /></div>
        </div>
      </div>
    </div>
  )
}
