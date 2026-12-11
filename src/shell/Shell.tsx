import { lazy, Suspense, useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { usePrefs } from '@/store/prefs'
import { useMedia } from '@/store/media'
import { cn } from '@/ui'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import { PageTransition } from './PageTransition'
import { CommandSearch } from './CommandSearch'
import { ToastLayer } from './ToastLayer'
import { MiniPlayer } from './MiniPlayer'
import { useFullscreen } from './Fullscreen'
import { useIsNarrow } from './useIsNarrow'

// Owned by T5; shown as a full-screen overlay while useMedia().mode === 'fullscreen'.
const FullscreenPlayer = lazy(() => import('@/pages/media/spotify/FullscreenPlayer'))

export function Shell() {
  const narrow = useIsNarrow()
  const collapsed = usePrefs((s) => s.sidebarCollapsed)
  const setPrefs = usePrefs((s) => s.set)
  const mediaMode = useMedia((s) => s.mode)
  const setMediaMode = useMedia((s) => s.setMode)
  const fullscreen = useFullscreen()
  const [drawer, setDrawer] = useState(false)
  const [search, setSearch] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setDrawer(false), [pathname, narrow])

  const toggleSidebar = useCallback(() => {
    if (narrow) setDrawer((d) => !d)
    else setPrefs({ sidebarCollapsed: !usePrefs.getState().sidebarCollapsed })
  }, [narrow, setPrefs])

  // keyboard: Ctrl+K search, Ctrl+B sidebar, F11 fullscreen, Esc layers
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey
      if (mod && e.key.toLowerCase() === 'k') { e.preventDefault(); setSearch((s) => !s) }
      else if (mod && e.key.toLowerCase() === 'b') { e.preventDefault(); toggleSidebar() }
      else if (e.key === 'F11') { e.preventDefault(); fullscreen.toggle() }
      else if (e.key === 'Escape') {
        if (useMedia.getState().mode === 'fullscreen') setMediaMode('compact')
        else setDrawer(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleSidebar, fullscreen.toggle, setMediaMode])

  // touch: swipe in from the left edge opens the sidebar; swipe left closes the drawer
  useEffect(() => {
    let sx = 0, sy = 0, tracking: 'open' | 'close' | null = null
    const start = (e: TouchEvent) => {
      const t = e.touches[0]; sx = t.clientX; sy = t.clientY
      tracking = sx < 24 ? 'open' : null
      if (drawer) tracking = 'close'
    }
    const move = (e: TouchEvent) => {
      if (!tracking) return
      const t = e.touches[0]; const dx = t.clientX - sx; const dy = Math.abs(t.clientY - sy)
      if (dy > 40) { tracking = null; return }
      if (tracking === 'open' && dx > 60) {
        if (narrow) setDrawer(true); else if (usePrefs.getState().sidebarCollapsed) setPrefs({ sidebarCollapsed: false })
        tracking = null
      } else if (tracking === 'close' && dx < -60) { setDrawer(false); tracking = null }
    }
    window.addEventListener('touchstart', start, { passive: true })
    window.addEventListener('touchmove', move, { passive: true })
    return () => { window.removeEventListener('touchstart', start); window.removeEventListener('touchmove', move) }
  }, [drawer, narrow, setPrefs])

  return (
    <div className="flex h-full w-full bg-bg text-text">
      {!narrow && (
        <div className={cn('shrink-0 border-r border-border transition-[width] duration-state')} style={{ width: collapsed ? 'var(--sidebar-w-collapsed)' : 'var(--sidebar-w)' }}>
          <Sidebar collapsed={collapsed} onSearch={() => setSearch(true)} />
        </div>
      )}

      {narrow && drawer && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60" onClick={() => setDrawer(false)} />
          <div className="pop-enter absolute inset-y-0 left-0 border-r border-border shadow-pop">
            <Sidebar collapsed={false} drawer onNavigate={() => setDrawer(false)} onClose={() => setDrawer(false)} onSearch={() => { setDrawer(false); setSearch(true) }} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar onToggleSidebar={toggleSidebar} onSearch={() => setSearch(true)} fullscreen={fullscreen} />
        <main className="min-h-0 flex-1">
          <PageTransition><Outlet /></PageTransition>
        </main>
        <MiniPlayer />
      </div>

      {mediaMode === 'fullscreen' && (
        <div className="fixed inset-0 z-50 bg-bg">
          <Suspense fallback={null}><FullscreenPlayer /></Suspense>
        </div>
      )}

      <CommandSearch open={search} onClose={() => setSearch(false)} />
      <ToastLayer />
    </div>
  )
}
