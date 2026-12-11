import { useState, type FormEvent, type ReactNode } from 'react'
import { NavLink, useNavigate, useSearchParams } from 'react-router-dom'
import { History, Home, Search } from 'lucide-react'
import { Input, SimulatedTag, cn } from '@/ui'
import { YT_RED } from './parts'

const links = [
  { to: '/youtube', label: 'Home', icon: Home, end: true },
  { to: '/youtube/history', label: 'History', icon: History },
]

/** YouTube frame: slim header with search + section links. */
export function Frame({ children }: { children: ReactNode }) {
  const nav = useNavigate()
  const [params] = useSearchParams()
  const [q, setQ] = useState(params.get('q') ?? '')
  const submit = (e: FormEvent) => { e.preventDefault(); if (q.trim()) nav('/youtube/search?q=' + encodeURIComponent(q.trim())) }
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-4 py-2 md:px-8">
        <span className="mr-2 font-serif text-lg" style={{ color: YT_RED }}>YouTube</span>
        <nav className="flex gap-1" aria-label="YouTube sections">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={({ isActive }) => cn('inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm transition-colors duration-hover', isActive ? 'bg-surface-3 font-medium' : 'text-text-2 hover:bg-surface-2 hover:text-text')}>
              <Icon size={16} /> <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
        <form onSubmit={submit} className="mx-auto min-w-[10rem] max-w-xl flex-1" role="search">
          <Input icon={<Search size={16} />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search videos" aria-label="Search YouTube" />
        </form>
        <SimulatedTag />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto w-full max-w-[90rem] px-4 py-5 md:px-8">{children}</div>
      </div>
    </div>
  )
}
