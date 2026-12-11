import { useState, type ReactNode } from 'react'
import { ArrowDown, ArrowUp, RotateCcw } from 'lucide-react'
import { Avatar, Badge, Button, IconButton, Input, ProgressBar, Select, Slider, Toggle } from '@/ui'
import { DEFAULT_ACCENT, usePrefs, type SettingsPrefs } from '@/store/prefs'
import { useNotify } from '@/store/notify'
import { user } from '@/mock/shared'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import type { ClawdState } from '@/store/clawd'
import { GroupTitle, Row } from './controls'

export interface Section {
  id: string
  label: string
  /** extra words that search matches */
  keywords: string
  simulated?: boolean
  render: () => ReactNode
}

function useSetting<K extends keyof SettingsPrefs>(k: K) {
  const v = usePrefs((s) => s.settings[k])
  const setSetting = usePrefs((s) => s.setSetting)
  return [v, (x: SettingsPrefs[K]) => setSetting({ [k]: x } as Partial<SettingsPrefs>)] as const
}

function SwitchRow({ k, label, desc }: { k: { [P in keyof SettingsPrefs]: SettingsPrefs[P] extends boolean ? P : never }[keyof SettingsPrefs]; label: string; desc?: string }) {
  const [v, set] = useSetting(k)
  return <Row label={label} desc={desc}><Toggle checked={v as boolean} onChange={set as (b: boolean) => void} label={label} /></Row>
}
function SelectRow<K extends keyof SettingsPrefs>({ k, label, desc, options }: { k: K; label: string; desc?: string; options: { value: string; label: string }[] }) {
  const [v, set] = useSetting(k)
  return <Row label={label} desc={desc}><Select label={label} value={String(v)} options={options} onChange={(x) => set(x as SettingsPrefs[K])} className="min-w-[10rem]" /></Row>
}

const SWATCHES = [
  { name: 'Clay', hex: '#D97757' }, { name: 'Amber', hex: '#D9A441' }, { name: 'Sage', hex: '#6BAF7B' },
  { name: 'Sky', hex: '#6C9BD2' }, { name: 'Lavender', hex: '#9B8AD4' }, { name: 'Rose', hex: '#D46A8C' },
]

function Accent() {
  const accent = usePrefs((s) => s.accent)
  const set = usePrefs((s) => s.set)
  const [draft, setDraft] = useState(accent)
  const valid = /^#[0-9a-f]{6}$/i.test(draft)
  return (
    <>
      <Row label="Accent colour" desc="Updates buttons, toggles and highlights immediately.">
        <span className="h-8 w-8 rounded-full border border-border" style={{ background: accent }} aria-hidden />
        <span className="font-mono text-xs text-text-2">{accent.toUpperCase()}</span>
      </Row>
      <div className="flex flex-wrap gap-3 py-4" role="radiogroup" aria-label="Accent swatches">
        {SWATCHES.map((s) => (
          <button
            key={s.hex} type="button" role="radio" aria-checked={accent.toLowerCase() === s.hex.toLowerCase()} aria-label={s.name}
            onClick={() => { set({ accent: s.hex }); setDraft(s.hex) }}
            className="flex h-touch w-touch items-center justify-center rounded-full border border-border transition-colors duration-hover hover:bg-surface-2"
          >
            <span className="h-7 w-7 rounded-full" style={{ background: s.hex, boxShadow: accent.toLowerCase() === s.hex.toLowerCase() ? '0 0 0 2px var(--bg), 0 0 0 4px var(--text)' : undefined }} />
          </button>
        ))}
      </div>
      <Row label="Custom colour" desc="Hex, e.g. #D97757">
        <Input aria-label="Custom accent hex" value={draft} onChange={(e) => setDraft(e.target.value)} className="w-28 font-mono" maxLength={7} />
        <Button size="md" disabled={!valid} onClick={() => set({ accent: draft })}>Apply</Button>
        <IconButton label="Reset accent" icon={<RotateCcw size={16} />} onClick={() => { set({ accent: DEFAULT_ACCENT }); setDraft(DEFAULT_ACCENT) }} />
      </Row>
    </>
  )
}

const WIDGET_NAMES: Record<string, string> = {
  printer: 'Printer status', sessions: 'Claude Code sessions', projects: 'Recent projects',
  nowPlaying: 'Now playing', system: 'System status', files: 'Recent files',
}

function HomeWidgets() {
  const widgets = usePrefs((s) => s.home.widgets)
  const setWidgets = usePrefs((s) => s.setHomeWidgets)
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= widgets.length) return
    const next = widgets.slice();[next[i], next[j]] = [next[j], next[i]]
    setWidgets(next)
  }
  return (
    <ul className="divide-y divide-border rounded-lg border border-border">
      {widgets.map((w, i) => {
        const name = WIDGET_NAMES[w.id] ?? w.id
        return (
          <li key={w.id} className="flex items-center gap-2 px-3 py-2">
            <span className={`min-w-0 flex-1 truncate text-sm ${w.visible ? '' : 'text-text-2'}`}>{name}</span>
            <IconButton label={`Move ${name} up`} icon={<ArrowUp size={16} />} disabled={i === 0} onClick={() => move(i, -1)} />
            <IconButton label={`Move ${name} down`} icon={<ArrowDown size={16} />} disabled={i === widgets.length - 1} onClick={() => move(i, 1)} />
            <Toggle checked={w.visible} label={`Show ${name}`} onChange={(v) => setWidgets(widgets.map((x) => (x.id === w.id ? { ...x, visible: v } : x)))} />
          </li>
        )
      })}
    </ul>
  )
}

const POSES: ClawdState[] = ['idle', 'thinking', 'working', 'celebrating', 'sleeping', 'reading', 'inspecting', 'music', 'holding-spool']

function ClawdSection() {
  const enabled = usePrefs((s) => s.clawdEnabled)
  const wander = usePrefs((s) => s.clawdWander)
  const speech = usePrefs((s) => s.clawdSpeech)
  const set = usePrefs((s) => s.set)
  return (
    <>
      <Row label="Show Clawd" desc="The little crab that keeps you company. Turn off to hide him everywhere."><Toggle checked={enabled} onChange={(v) => set({ clawdEnabled: v })} label="Show Clawd" /></Row>
      <Row label="Speech bubbles" desc="Tap Clawd for a short message."><Toggle checked={speech} onChange={(v) => set({ clawdSpeech: v })} label="Speech bubbles" /></Row>
      <Row label="Wander" desc="Clawd slowly strolls along the bottom edge. Ignored when reduced motion is on."><Toggle checked={wander} onChange={(v) => set({ clawdWander: v })} label="Wander" /></Row>
      <GroupTitle>Poses</GroupTitle>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {POSES.map((p) => (
          <div key={p} className="flex flex-col items-center gap-1 rounded-lg border border-border bg-bg p-3">
            <div className="flex h-16 items-center">{enabled ? <ClawdSlot state={p} size={56} /> : <span className="text-xs text-text-2">hidden</span>}</div>
            <span className="text-xs text-text-2">{p}</span>
          </div>
        ))}
      </div>
    </>
  )
}

function Accounts() {
  const push = useNotify((s) => s.push)
  const accts = [
    { name: 'Anthropic', detail: 'adam@example.com · Max', on: true },
    { name: 'GitHub', detail: 'TheLaunchLabYT', on: true },
    { name: 'Spotify', detail: 'Premium', on: true },
    { name: 'Google Drive', detail: 'Not connected', on: false },
    { name: 'Netflix', detail: 'Not connected', on: false },
  ]
  return (
    <>
      <div className="mb-4 flex items-center gap-3">
        <Avatar name={user.name} size={44} />
        <div><div className="text-sm">{user.name}</div><div className="text-xs text-text-2">{user.plan} plan</div></div>
      </div>
      <ul className="divide-y divide-border rounded-lg border border-border">
        {accts.map((a) => (
          <li key={a.name} className="flex items-center gap-3 px-4 py-3">
            <div className="min-w-0 flex-1"><div className="text-sm">{a.name}</div><div className="truncate text-xs text-text-2">{a.detail}</div></div>
            <Badge tone={a.on ? 'success' : 'neutral'}>{a.on ? 'Connected' : 'Not connected'}</Badge>
            <Button size="sm" variant={a.on ? 'ghost' : 'secondary'} onClick={() => push({ title: a.on ? `${a.name} disconnected` : `${a.name} connected`, body: 'Simulated, nothing changed.' })}>{a.on ? 'Disconnect' : 'Connect'}</Button>
          </li>
        ))}
      </ul>
    </>
  )
}

function Appearance() {
  const [scale, setScale] = useSetting('fontScale')
  const [rm, setRm] = useSetting('reduceMotion')
  return (
    <>
      <SelectRow k="density" label="Density" desc="Layout spacing preference (applied by pages as they adopt it)." options={[{ value: 'comfortable', label: 'Comfortable' }, { value: 'compact', label: 'Compact' }]} />
      <Row label="Text size" desc={`${scale}% of default`}><Slider label="Text size" value={scale} min={90} max={125} step={5} onChange={setScale} /></Row>
      <Row label="Reduce motion" desc="Turns off animations and transitions everywhere."><Toggle checked={rm} onChange={setRm} label="Reduce motion" /></Row>
    </>
  )
}

function Theme() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg border-2 border-accent bg-bg p-4"><div className="text-sm">Dark</div><div className="text-xs text-text-2">Active. Calm and easy on old screens.</div></div>
        <div className="rounded-lg border border-border p-4 opacity-60"><div className="flex items-center gap-2 text-sm">Light <Badge>Coming soon</Badge></div><div className="text-xs text-text-2">Not available yet.</div></div>
      </div>
    </>
  )
}

function About() {
  return (
    <>
      <Row label="MakerOS" desc="A custom desktop shell for a touchscreen ThinkPad Yoga 11e."><Badge tone="accent">v0.1 prototype</Badge></Row>
      <Row label="Build" desc="Frontend only. All data is mock."><span className="text-xs text-text-2">React · TypeScript · Vite</span></Row>
      <Row label="Disk (simulated)" desc="38 GB of 128 GB used"><div className="w-40"><ProgressBar value={30} label="Disk usage" /></div></Row>
      <Row label="Reset preferences" desc="Restore accent, display, Clawd and all settings to defaults."><ResetButton /></Row>
    </>
  )
}
function ResetButton() {
  const reset = usePrefs((s) => s.reset)
  const push = useNotify((s) => s.push)
  return <Button variant="danger" onClick={() => { reset(); push({ title: 'Preferences reset' }) }}>Reset</Button>
}

export const SECTIONS: Section[] = [
  { id: 'appearance', label: 'Appearance', keywords: 'density text size font scale motion animation reduce', render: () => <Appearance /> },
  { id: 'theme', label: 'Theme', keywords: 'dark light colour mode', render: () => <Theme /> },
  { id: 'accent', label: 'Accent colour', keywords: 'color highlight swatch hex', render: () => <Accent /> },
  { id: 'home', label: 'Homepage', keywords: 'widgets order visibility layout customise', render: () => (<><p className="mb-3 text-sm text-text-2">Choose which widgets appear on Home and in what order.</p><HomeWidgets /></>) },
  { id: 'clawd', label: 'Clawd', keywords: 'mascot crab companion wander speech bubble pet', render: () => <ClawdSection /> },
  { id: 'accounts', label: 'Accounts', keywords: 'sign in github spotify google connect profile', simulated: true, render: () => <Accounts /> },
  { id: 'ai', label: 'AI', keywords: 'assistant model claude streaming tone tools context', simulated: true, render: () => (
    <>
      <SelectRow k="aiModel" label="Default model" options={[{ value: 'claude-sonnet', label: 'Sonnet' }, { value: 'claude-opus', label: 'Opus' }, { value: 'claude-haiku', label: 'Haiku' }]} />
      <SelectRow k="aiTone" label="Response style" options={[{ value: 'concise', label: 'Concise' }, { value: 'balanced', label: 'Balanced' }, { value: 'detailed', label: 'Detailed' }]} />
      <SwitchRow k="aiStreaming" label="Stream replies" desc="Reveal answers as they are written." />
      <SwitchRow k="aiToolActivity" label="Show tool activity" desc="Display blocks for tools the assistant uses." />
      <SwitchRow k="aiProjectContext" label="Include project context" />
    </>) },
  { id: 'printer', label: 'Printer', keywords: 'bambu 3d print units camera alerts filament', simulated: true, render: () => (
    <>
      <SelectRow k="printerUnits" label="Units" options={[{ value: 'metric', label: 'Metric (mm, °C)' }, { value: 'imperial', label: 'Imperial (in, °F)' }]} />
      <SwitchRow k="printerCamera" label="Show camera preview" />
      <SwitchRow k="printerAutoStart" label="Start queued prints automatically" />
      <SwitchRow k="printerAlertDone" label="Alert when a print finishes" />
      <SwitchRow k="printerAlertError" label="Alert on print errors" />
    </>) },
  { id: 'media', label: 'Media', keywords: 'spotify youtube netflix volume lyrics crossfade autoplay mini player', simulated: true, render: () => <MediaSection /> },
  { id: 'system', label: 'System', keywords: 'clock 24 hour fullscreen sleep touch kiosk', simulated: true, render: () => (
    <>
      <SwitchRow k="sysClock24" label="24-hour clock" />
      <SwitchRow k="sysAutoFullscreen" label="Start in fullscreen" />
      <SwitchRow k="sysTouchTargets" label="Large touch targets" />
      <SelectRow k="sysSleepMin" label="Sleep after" options={[{ value: '5', label: '5 minutes' }, { value: '15', label: '15 minutes' }, { value: '30', label: '30 minutes' }, { value: '0', label: 'Never' }]} />
    </>) },
  { id: 'notifications', label: 'Notifications', keywords: 'alerts sounds toast print sessions', simulated: true, render: () => <NotifSection /> },
  { id: 'about', label: 'About', keywords: 'version reset build info', render: () => <About /> },
]

function MediaSection() {
  const [vol, setVol] = useSetting('mediaVolume')
  return (
    <>
      <Row label="Default volume" desc={`${vol}%`}><Slider label="Default volume" value={vol} min={0} max={100} onChange={setVol} /></Row>
      <SwitchRow k="mediaCrossfade" label="Crossfade tracks" />
      <SwitchRow k="mediaLyrics" label="Show synced lyrics" />
      <SwitchRow k="mediaAutoplay" label="Autoplay similar" />
      <SwitchRow k="mediaMiniPlayer" label="Show mini-player" />
    </>
  )
}
function NotifSection() {
  const [on] = useSetting('notifEnabled')
  return (
    <>
      <SwitchRow k="notifEnabled" label="Enable notifications" />
      {on && (<>
        <SwitchRow k="notifSounds" label="Play sounds" />
        <SwitchRow k="notifPrint" label="Print updates" />
        <SwitchRow k="notifSessions" label="Claude Code session updates" />
        <SwitchRow k="notifMedia" label="Media track changes" />
      </>)}
    </>
  )
}
