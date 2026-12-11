import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { Home, Library, Search } from 'lucide-react'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { SimulatedTag, cn } from '@/ui'
import { SPOTIFY_GREEN } from './parts'
import '../playback' // starts the playback simulation as soon as any Spotify page loads

const tabs = [
  { to: '/spotify', label: 'Home', icon: Home, end: true },
  { to: '/spotify/search', label: 'Search', icon: Search },
  { to: '/spotify/library', label: 'Your Library', icon: Library },
]

/** Shared Spotify page frame: top tab bar + scrolling content + Clawd with headphones. */
export function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex shrink-0 items-center gap-2 border-b border-border px-4 py-2 md:px-8">
        <span className="mr-2 font-serif text-lg" style={{ color: SPOTIFY_GREEN }}>Spotify</span>
        <nav className="flex gap-1" aria-label="Spotify sections">
          {tabs.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => cn('inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm transition-colors duration-hover', isActive ? 'bg-surface-3 text-text font-medium' : 'text-text-2 hover:bg-surface-2 hover:text-text')}>
              <Icon size={16} /> <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>
        <div className="flex-1" />
        <SimulatedTag />
        <span className="hidden text-xs text-text-2 md:inline">Mock library · no audio</span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8">{children}</div>
        <div className="pointer-events-none sticky bottom-2 float-right mr-4"><ClawdSlot state="music" anchor="corner" size={56} /></div>
      </div>
    </div>
  )
}
