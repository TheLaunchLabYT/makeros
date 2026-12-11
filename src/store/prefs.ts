import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/** Persisted user preferences. T1 scaffold; T6 fills logic (Settings page). */
export type ThemeName = 'dark'
export interface HomeWidgetPref { id: string; visible: boolean }

export interface PrefsState {
  theme: ThemeName
  /** accent colour as #rrggbb; applied live to --accent-rgb */
  accent: string
  sidebarCollapsed: boolean
  clawdEnabled: boolean
  home: { widgets: HomeWidgetPref[] }
  set: (patch: Partial<Omit<PrefsState, 'set' | 'setHomeWidgets'>>) => void
  setHomeWidgets: (widgets: HomeWidgetPref[]) => void
}

export const DEFAULT_ACCENT = '#D97757'

export function hexToRgbTriplet(hex: string): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return '217 119 87'
  const n = parseInt(m[1], 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

export function applyAccent(hex: string) {
  document.documentElement.style.setProperty('--accent-rgb', hexToRgbTriplet(hex))
}

export const usePrefs = create<PrefsState>()(
  persist(
    (set) => ({
      theme: 'dark',
      accent: DEFAULT_ACCENT,
      sidebarCollapsed: false,
      clawdEnabled: true,
      home: {
        widgets: [
          { id: 'printer', visible: true },
          { id: 'sessions', visible: true },
          { id: 'projects', visible: true },
          { id: 'nowPlaying', visible: true },
          { id: 'system', visible: true },
          { id: 'files', visible: true },
        ],
      },
      set: (patch) => set(patch),
      setHomeWidgets: (widgets) => set({ home: { widgets } }),
    }),
    {
      name: 'makeros.prefs',
      onRehydrateStorage: () => (state) => { if (state) applyAccent(state.accent) },
    },
  ),
)

// keep --accent-rgb in sync whenever the accent preference changes
usePrefs.subscribe((s, prev) => { if (s.accent !== prev.accent) applyAccent(s.accent) })
