import { PanelLeft, Search } from 'lucide-react'
import { useNav } from '@/router/useNav'
import { IconButton } from '@/ui'
import { FullscreenButton } from './Fullscreen'

export interface TopBarProps {
  onToggleSidebar: () => void
  onSearch: () => void
  fullscreen: { on: boolean; toggle: () => void }
}

export function TopBar({ onToggleSidebar, onSearch, fullscreen }: TopBarProps) {
  const { current } = useNav()
  return (
    <header className="flex shrink-0 items-center gap-2 border-b border-border px-2" style={{ height: 'var(--topbar-h)' }}>
      <IconButton label="Toggle sidebar (Ctrl+B)" icon={<PanelLeft size={18} />} onClick={onToggleSidebar} />
      <div className="min-w-0 flex-1 truncate text-sm text-text-2">{current?.label ?? 'MakerOS'}</div>
      <IconButton label="Search (Ctrl+K)" icon={<Search size={18} />} onClick={onSearch} />
      <FullscreenButton {...fullscreen} />
    </header>
  )
}
