import { useEffect, type ReactNode } from 'react'
import { Printer, Music2, FileText, Box, Folder, Pause, Play } from 'lucide-react'
import { Badge, Button, IconButton, ProgressBar } from '@/ui'
import { useNav } from '@/router/useNav'
import { useMedia } from '@/store/media'
import { usePrinter, etaMinutes } from '@/pages/maker/printer/store'
import { useBattery, useWifi, useClock } from '@/system'
import { files, projects } from '@/mock/shared'
import { claudeSessions, systemStatus } from '../mock'
import { Widget } from './Widget'

const row = 'flex min-h-touch w-full items-center gap-3 rounded-md px-2 text-left text-sm transition-colors duration-hover hover:bg-surface-2'

function PrinterWidget() {
  const { go } = useNav()
  const { status, job, progress, nozzle, bed, speed, tick } = usePrinter()
  useEffect(() => {
    const id = setInterval(() => tick(), 1000)
    return () => clearInterval(id)
  }, [tick])
  const eta = job ? Math.round(etaMinutes(progress, job.totalMin, speed)) : 0
  const live = status === 'printing' || status === 'paused'
  return (
    <Widget title="Printer" simulated action={<Button size="sm" variant="ghost" onClick={() => go('/printer')}>Open</Button>}>
      <div className="mb-2 flex items-center gap-2 text-sm"><Printer size={16} className="text-text-2" />Printer<Badge tone={status === 'printing' ? 'success' : 'neutral'}>{status}</Badge></div>
      <p className="truncate text-sm text-text-2">{live && job ? job.name : 'No active job'}</p>
      <div className="my-3"><ProgressBar value={live ? progress : 0} label="Print progress" /></div>
      <div className="flex justify-between text-xs text-text-2"><span>{live ? `${Math.round(progress)}% · ${eta} min left` : 'Idle'}</span><span>Nozzle {Math.round(nozzle)}° · Bed {Math.round(bed)}°</span></div>
    </Widget>
  )
}

const statusTone = { running: 'success', waiting: 'warning', done: 'neutral' } as const
function SessionsWidget() {
  const { go } = useNav()
  return (
    <Widget title="Claude Code sessions" simulated>
      <ul className="space-y-1">
        {claudeSessions.map((s) => (
          <li key={s.id}>
            <button className={row} onClick={() => go(`/dev/session/${s.id}`)}>
              <span className="min-w-0 flex-1"><span className="block truncate">{s.title}</span><span className="block truncate text-xs text-text-2">{s.project}</span></span>
              <Badge tone={statusTone[s.status]}>{s.status}</Badge>
            </button>
          </li>
        ))}
      </ul>
    </Widget>
  )
}

function ProjectsWidget() {
  const { go } = useNav()
  return (
    <Widget title="Recent projects">
      <ul className="space-y-1">
        {projects.slice(0, 4).map((p) => (
          <li key={p.id}>
            <button className={row} onClick={() => go(p.kind === 'print' ? '/library' : '/dev')}>
              <Folder size={16} className="shrink-0 text-text-2" />
              <span className="min-w-0 flex-1 truncate">{p.name}</span>
              <span className="shrink-0 text-xs text-text-2">{p.updated}</span>
            </button>
          </li>
        ))}
      </ul>
    </Widget>
  )
}

function NowPlayingWidget() {
  const { go } = useNav()
  const { track, playing, toggle, position } = useMedia()
  return (
    <Widget title="Now playing" action={<Button size="sm" variant="ghost" onClick={() => go('/spotify')}>Spotify</Button>}>
      {track ? (
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-surface-3"><Music2 size={20} className="text-text-2" /></div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm">{track.title}</p>
            <p className="truncate text-xs text-text-2">{track.artist}</p>
            <div className="mt-2"><ProgressBar value={(position / track.duration) * 100} label="Track position" /></div>
          </div>
          <IconButton label={playing ? 'Pause' : 'Play'} icon={playing ? <Pause size={18} /> : <Play size={18} />} onClick={toggle} />
        </div>
      ) : (
        <p className="text-sm text-text-2">Nothing playing. Start something in Spotify and it shows up here.</p>
      )}
    </Widget>
  )
}

function SystemWidget() {
  const battery = useBattery()
  const wifi = useWifi()
  const { now } = useClock()
  return (
    <Widget title="System" simulated>
      <div className="space-y-3">
        {systemStatus.map((s) => (
          <div key={s.id}>
            <div className="mb-1 flex justify-between text-xs text-text-2"><span>{s.label}</span><span>{s.value}%</span></div>
            <ProgressBar value={s.value} label={s.label} />
          </div>
        ))}
        <p className="text-xs text-text-2">
          Battery {Math.round(battery.level * 100)}%{battery.charging ? ' (charging)' : ''} · {wifi.connected ? wifi.ssid : 'Offline'} · {now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </Widget>
  )
}

function FilesWidget() {
  const { go } = useNav()
  return (
    <Widget title="Recent files">
      <ul className="space-y-1">
        {files.map((f) => (
          <li key={f.id}>
            <button className={row} onClick={() => go(f.kind === 'model' ? '/library' : '/drive')}>
              {f.kind === 'model' ? <Box size={16} className="shrink-0 text-text-2" /> : <FileText size={16} className="shrink-0 text-text-2" />}
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="shrink-0 text-xs text-text-2">{f.updated}</span>
            </button>
          </li>
        ))}
      </ul>
    </Widget>
  )
}

export const WIDGETS: Record<string, { label: string; render: () => ReactNode }> = {
  printer: { label: 'Printer status', render: () => <PrinterWidget /> },
  sessions: { label: 'Claude Code sessions', render: () => <SessionsWidget /> },
  projects: { label: 'Recent projects', render: () => <ProjectsWidget /> },
  nowPlaying: { label: 'Now playing', render: () => <NowPlayingWidget /> },
  system: { label: 'System status', render: () => <SystemWidget /> },
  files: { label: 'Recent files', render: () => <FilesWidget /> },
}
