import { NavLink } from 'react-router-dom'
import { PanelLeftClose, PenSquare, Search } from 'lucide-react'
import { navSections } from '@/router/nav.config'
import { useNav } from '@/router/useNav'
import { Avatar, IconButton, Tooltip, cn } from '@/ui'
import { user } from '@/mock/shared'
import { StatusArea } from './StatusArea'

export interface SidebarProps {
  collapsed: boolean
  /** drawer mode (narrow screens): always expanded, with a close button */
  drawer?: boolean
  onNavigate?: () => void
  onClose?: () => void
  onSearch: () => void
}

export function Sidebar({ collapsed, drawer, onNavigate, onClose, onSearch }: SidebarProps) {
  const { go, isActive } = useNav()
  const slim = collapsed && !drawer
  const row = 'flex h-10 items-center gap-3 rounded-md px-3 text-sm transition-colors duration-hover'

  return (
    <nav aria-label="Main" className="flex h-full flex-col bg-sidebar" style={{ width: slim ? 'var(--sidebar-w-collapsed)' : 'var(--sidebar-w)' }}>
      <div className={cn('flex items-center gap-1 px-3 pt-3', slim && 'flex-col')}>
        {drawer && <IconButton label="Close menu" icon={<PanelLeftClose size={18} />} onClick={onClose} />}
        <button onClick={() => { go('/assistant'); onNavigate?.() }} className={cn(row, 'flex-1 text-text hover:bg-surface-2', slim && 'w-10 flex-none justify-center px-0')} aria-label="New conversation">
          <PenSquare size={18} />{!slim && 'New'}
        </button>
        <button onClick={onSearch} className={cn(row, 'text-text-2 hover:bg-surface-2 hover:text-text', slim ? 'w-10 justify-center px-0' : 'flex-1')} aria-label="Search (Ctrl+K)">
          <Search size={18} />{!slim && <><span>Search</span><kbd className="ml-auto text-2xs text-text-2">Ctrl K</kbd></>}
        </button>
      </div>

      <div className="mt-3 min-h-0 flex-1 overflow-y-auto overscroll-contain px-3 pb-3">
        {navSections.map((s) => (
          <div key={s.id} className="mb-3">
            {s.label && s.id !== 'home' && (slim ? <div className="mx-2 mb-1 mt-2 border-t border-border" /> : <div className="px-3 pb-1 pt-2 text-2xs uppercase tracking-wider text-text-2">{s.label}</div>)}
            {s.items.map((it) => {
              const active = isActive(it.path)
              const Icon = it.icon
              const link = (
                <NavLink
                  key={it.id} to={it.path} end={it.path === '/'} onClick={onNavigate}
                  aria-current={active ? 'page' : undefined}
                  className={cn(row, active ? 'bg-surface-3 text-text font-medium' : 'text-text-2 hover:bg-surface-2 hover:text-text', slim && 'justify-center px-0')}
                >
                  <Icon size={18} className={active ? 'text-accent' : undefined} />
                  {!slim && <span className="truncate">{it.label}</span>}
                  {slim && <span className="sr-only">{it.label}</span>}
                </NavLink>
              )
              return slim ? <Tooltip key={it.id} label={it.label} side="right">{link}</Tooltip> : link
            })}
          </div>
        ))}
      </div>

      <div className="border-t border-border px-3 py-2">
        <StatusArea compact={slim} />
        <div className={cn('mt-1 flex items-center gap-3 rounded-md px-2 py-2', slim && 'justify-center px-0')}>
          <Avatar name={user.name} size={32} />
          {!slim && <div className="min-w-0 leading-tight"><div className="truncate text-sm font-medium">{user.name}</div><div className="text-xs text-text-2">{user.plan}</div></div>}
        </div>
      </div>
    </nav>
  )
}
