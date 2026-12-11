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
  /** Clawd wanders along the bottom edge (corner anchor) */
  clawdWander: boolean
  /** Clawd shows speech bubbles on click */
  clawdSpeech: boolean
  settings: SettingsPrefs
  home: { widgets: HomeWidgetPref[] }
  set: (patch: Partial<Omit<PrefsState, 'set' | 'setHomeWidgets' | 'setSetting' | 'reset'>>) => void
  setSetting: (patch: Partial<SettingsPrefs>) => void
  /** reset appearance + settings (keeps home widgets) */
  reset: () => void
  setHomeWidgets: (widgets: HomeWidgetPref[]) => void
}

export interface SettingsPrefs {
  density: 'comfortable' | 'compact'
  fontScale: number
  reduceMotion: boolean
  aiModel: string
  aiStreaming: boolean
  aiToolActivity: boolean
  aiProjectContext: boolean
  aiTone: string
  printerUnits: 'metric' | 'imperial'
  printerAutoStart: boolean
  printerAlertDone: boolean
  printerAlertError: boolean
  printerCamera: boolean
  mediaVolume: number
  mediaCrossfade: boolean
  mediaLyrics: boolean
  mediaAutoplay: boolean
  mediaMiniPlayer: boolean
  sysClock24: boolean
  sysAutoFullscreen: boolean
  sysSleepMin: string
  sysTouchTargets: boolean
  notifEnabled: boolean
  notifSounds: boolean
  notifPrint: boolean
  notifSessions: boolean
  notifMedia: boolean
}

export const DEFAULT_SETTINGS: SettingsPrefs = {
  density: 'comfortable', fontScale: 100, reduceMotion: false,
  aiModel: 'claude-sonnet', aiStreaming: true, aiToolActivity: true, aiProjectContext: true, aiTone: 'balanced',
  printerUnits: 'metric', printerAutoStart: false, printerAlertDone: true, printerAlertError: true, printerCamera: true,
  mediaVolume: 70, mediaCrossfade: true, mediaLyrics: true, mediaAutoplay: true, mediaMiniPlayer: true,
  sysClock24: true, sysAutoFullscreen: false, sysSleepMin: '15', sysTouchTargets: true,
  notifEnabled: true, notifSounds: false, notifPrint: true, notifSessions: true, notifMedia: false,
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
      clawdWander: false,
      clawdSpeech: true,
      settings: DEFAULT_SETTINGS,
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
      setSetting: (patch) => set((s) => ({ settings: { ...s.settings, ...patch } })),
      reset: () => set({ accent: DEFAULT_ACCENT, clawdEnabled: true, clawdWander: false, clawdSpeech: true, settings: DEFAULT_SETTINGS }),
      setHomeWidgets: (widgets) => set({ home: { widgets } }),
    }),
    {
      name: 'makeros.prefs',
      version: 1,
      merge: (persisted, current) => {
        const p = (persisted ?? {}) as Partial<PrefsState>
        return { ...current, ...p, settings: { ...DEFAULT_SETTINGS, ...(p.settings ?? {}) } }
      },
      onRehydrateStorage: () => (state) => { if (state) { applyAccent(state.accent); applyDisplay(state.settings) } },
    },
  ),
)

// keep --accent-rgb in sync whenever the accent preference changes
usePrefs.subscribe((s, prev) => { if (s.accent !== prev.accent) applyAccent(s.accent) })

/** Global display prefs: text scale + reduced motion (injected rule, no network). */
export function applyDisplay(st: SettingsPrefs) {
  const root = document.documentElement
  root.style.fontSize = `${st.fontScale}%`
  root.toggleAttribute('data-reduce-motion', st.reduceMotion)
  if (!document.getElementById('mk-reduce-motion')) {
    const el = document.createElement('style')
    el.id = 'mk-reduce-motion'
    el.textContent = '[data-reduce-motion] *, [data-reduce-motion] *::before, [data-reduce-motion] *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }'
    document.head.appendChild(el)
  }
}
if (typeof document !== 'undefined') {
  usePrefs.subscribe((s, prev) => { if (s.settings.fontScale !== prev.settings.fontScale || s.settings.reduceMotion !== prev.settings.reduceMotion) applyDisplay(s.settings) })
}
