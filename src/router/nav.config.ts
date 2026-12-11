import {
  Home, TerminalSquare, Sparkles, Boxes, Printer, Music2, CirclePlay, Clapperboard, Feather, HardDrive, Settings,
  type LucideIcon,
} from 'lucide-react'

export interface NavItem { id: string; label: string; path: string; icon: LucideIcon; keywords?: string }
export interface NavSection { id: string; label: string | null; items: NavItem[] }

export const navSections: NavSection[] = [
  { id: 'home', label: 'Home', items: [{ id: 'home', label: 'Home', path: '/', icon: Home }] },
  {
    id: 'workspace', label: 'Workspace',
    items: [
      { id: 'dev', label: 'Development', path: '/dev', icon: TerminalSquare, keywords: 'claude code sessions terminal' },
      { id: 'assistant', label: 'Assistant', path: '/assistant', icon: Sparkles, keywords: 'ai chat claude' },
    ],
  },
  {
    id: 'maker', label: 'Maker',
    items: [
      { id: 'library', label: 'Model Library', path: '/library', icon: Boxes, keywords: '3d models stl' },
      { id: 'printer', label: 'Printer Lab', path: '/printer', icon: Printer, keywords: 'bambu 3d print' },
    ],
  },
  {
    id: 'media', label: 'Media',
    items: [
      { id: 'spotify', label: 'Spotify', path: '/spotify', icon: Music2, keywords: 'music' },
      { id: 'youtube', label: 'YouTube', path: '/youtube', icon: CirclePlay, keywords: 'video' },
      { id: 'netflix', label: 'Netflix', path: '/netflix', icon: Clapperboard, keywords: 'movies shows' },
    ],
  },
  {
    id: 'personal', label: 'Personal',
    items: [
      { id: 'quill', label: 'Quill', path: '/quill', icon: Feather, keywords: 'writing notes' },
      { id: 'drive', label: 'Google Drive', path: '/drive', icon: HardDrive, keywords: 'files cloud' },
    ],
  },
  { id: 'system', label: 'System', items: [{ id: 'settings', label: 'Settings', path: '/settings', icon: Settings, keywords: 'preferences' }] },
]

export const navItems: NavItem[] = navSections.flatMap((s) => s.items)

/** Best nav item for a pathname (longest-prefix match). */
export function navForPath(pathname: string): NavItem | undefined {
  let best: NavItem | undefined
  for (const it of navItems) {
    const match = it.path === '/' ? pathname === '/' : pathname === it.path || pathname.startsWith(it.path + '/')
    if (match && (!best || it.path.length > best.path.length)) best = it
  }
  return best
}
