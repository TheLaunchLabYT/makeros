import { useEffect, useState, type ReactNode } from 'react'
import { Pause, Play, Square, Lightbulb, X, ListPlus } from 'lucide-react'
import { Page, Card, Button, IconButton, Badge, ProgressBar, SimulatedTag, Slider, Toggle, Modal, EmptyState } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { fmtTime } from '../mock/models'
import { ModelPreview } from '../components/ModelPreview'
import { Webcam } from './Webcam'
import { usePrinter, etaMinutes, SIM_FACTOR, type PrinterStatus, type SpeedMode } from './store'

const STATUS: Record<PrinterStatus, { label: string; tone: 'success' | 'warning' | 'neutral' | 'danger' }> = {
  printing: { label: 'Printing', tone: 'success' }, paused: { label: 'Paused', tone: 'warning' },
  idle: { label: 'Idle', tone: 'neutral' }, stopped: { label: 'Stopped', tone: 'danger' },
}
const SPEEDS: SpeedMode[] = ['silent', 'standard', 'sport', 'ludicrous']
const Label = ({ children }: { children: ReactNode }) => <h2 className="mb-2 text-2xs font-medium uppercase tracking-wider text-text-2">{children}</h2>

function Temp({ name, value, target }: { name: string; value: number; target: number }) {
  return (
    <Card padding="sm">
      <div className="text-xs text-text-2">{name}</div>
      <div className="mt-0.5 text-xl tabular-nums">{Math.round(value)}°<span className="text-sm text-text-2"> / {target}°</span></div>
      <ProgressBar className="mt-2" value={(value / Math.max(target, 1)) * 100} tone={value > target + 5 ? 'warning' : 'accent'} label={`${name} temperature`} />
    </Card>
  )
}

export default function PrinterPage() {
  const s = usePrinter()
  const [confirm, setConfirm] = useState(false)
  useEffect(() => {
    const t = window.setInterval(() => usePrinter.getState().tick(), 1000)
    usePrinter.getState().tick()
    return () => window.clearInterval(t)
  }, [])

  const { job, status, progress, speed } = s
  const active = status === 'printing' || status === 'paused'
  const eta = job ? etaMinutes(progress, job.totalMin, speed) : 0
  const layer = job ? Math.max(1, Math.round((progress / 100) * job.totalLayers)) : 0
  const st = STATUS[status]

  return (
    <Page
      width="full"
      title="Printer Lab"
      subtitle="Bambu Lab X2D · Studio lab"
      actions={<><SimulatedTag /><ClawdSlot state="holding-spool" anchor="inline" size={44} /></>}
    >
      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><Webcam /></div>

        <Card className="flex flex-col">
          <div className="flex items-center justify-between"><Label>Current print</Label><Badge tone={st.tone}>{st.label}</Badge></div>
          {job && status !== 'idle' ? (
            <>
              <div className="flex items-center gap-3">
                <div className="h-20 w-24 shrink-0 rounded-md bg-surface-2 p-1"><ModelPreview kind={job.kind} color={job.color} label={job.name} /></div>
                <div className="min-w-0"><div className="truncate font-medium">{job.name}</div><div className="text-xs text-text-2">Layer {layer} / {job.totalLayers}</div></div>
              </div>
              <div className="mt-4 flex items-end justify-between"><span className="text-3xl tabular-nums">{progress.toFixed(1)}%</span><span className="pb-1 text-sm text-text-2">{active ? `${fmtTime(eta)} left` : status === 'stopped' ? 'Cancelled' : ''}</span></div>
              <ProgressBar className="mt-2" value={progress} tone={status === 'paused' ? 'warning' : status === 'stopped' ? 'danger' : 'accent'} label="Print progress" />
            </>
          ) : (
            <EmptyState title="Nothing printing" description={s.queue.length ? 'Start the next job in the queue.' : 'Send a model from the Model Library.'} />
          )}
          <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
            {status === 'printing' && <Button icon={<Pause size={16} />} onClick={s.pause}>Pause</Button>}
            {status === 'paused' && <Button variant="primary" icon={<Play size={16} />} onClick={s.resume}>Resume</Button>}
            {active && <Button variant="danger" icon={<Square size={16} />} onClick={() => setConfirm(true)}>Stop</Button>}
            {!active && <Button variant="primary" icon={<Play size={16} />} disabled={!s.queue.length} onClick={s.startNext}>Start next</Button>}
            <SimulatedTag className="ml-auto" />
          </div>
        </Card>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-4">
        <Temp name="Nozzle" value={s.nozzle} target={220} />
        <Temp name="Bed" value={s.bed} target={60} />
        <Temp name="Chamber" value={s.chamber} target={38} />
        <Card padding="sm">
          <div className="text-xs text-text-2">Speed profile</div>
          <div className="mt-1 text-xl capitalize">{speed}</div>
          <div className="mt-1 text-xs text-text-2">Sim clock ×{SIM_FACTOR}</div>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Label>AMS filament</Label>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {s.ams.map((a) => (
              <Card key={a.id} padding="sm" className={a.id === s.activeSlot ? 'border-accent/50' : ''}>
                <div className="flex items-center justify-between text-xs text-text-2"><span>Slot {a.id}</span>{a.id === s.activeSlot && <Badge tone="accent">Active</Badge>}</div>
                <div className="mt-2 h-8 rounded-sm" style={{ background: a.color }} aria-hidden />
                <div className="mt-2 text-sm font-medium">{a.material}</div>
                <div className="text-xs text-text-2">{a.brand}</div>
                <ProgressBar className="mt-2" value={a.remaining} tone={a.remaining < 30 ? 'warning' : 'success'} label={`Slot ${a.id} remaining`} />
                <div className="mt-1 text-xs tabular-nums text-text-2">{Math.round(a.remaining)}% left</div>
              </Card>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between"><Label>Controls</Label><SimulatedTag className="mb-2" /></div>
          <Card className="space-y-4">
            <div className="flex items-center justify-between"><span className="inline-flex items-center gap-2 text-sm"><Lightbulb size={16} />Chamber light</span><Toggle checked={s.light} onChange={s.setLight} label="Chamber light" /></div>
            <div><div className="mb-1 flex justify-between text-sm"><span>Part cooling fan</span><span className="tabular-nums text-text-2">{s.fan}%</span></div><Slider value={s.fan} min={0} max={100} step={5} onChange={s.setFan} label="Part cooling fan" /></div>
            <div>
              <div className="mb-1 text-sm">Speed</div>
              <div className="grid grid-cols-4 gap-1" role="group" aria-label="Speed profile">
                {SPEEDS.map((p) => (
                  <button key={p} aria-pressed={speed === p} onClick={() => s.setSpeed(p)} className={`h-10 rounded-md text-xs capitalize transition-colors duration-hover ${speed === p ? 'bg-surface-3 font-medium' : 'text-text-2 hover:bg-surface-2'}`}>{p === 'ludicrous' ? 'Ludi.' : p}</button>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div>
          <Label>Queue ({s.queue.length})</Label>
          <Card padding="none" className="divide-y divide-border">
            {s.queue.length === 0 && <div className="p-4 text-sm text-text-2"><ListPlus size={16} className="mr-2 inline" />Queue is empty. Use “Print on X2D” in the Model Library.</div>}
            {s.queue.map((q, i) => (
              <div key={q.qid} className="flex items-center gap-3 p-3">
                <div className="h-10 w-12 shrink-0 rounded-sm bg-surface-2"><ModelPreview kind={q.job.kind} color={q.job.color} label={q.job.name} /></div>
                <div className="min-w-0 flex-1"><div className="truncate text-sm">{q.job.name}</div><div className="text-xs text-text-2">{i === 0 ? 'Next · ' : ''}{fmtTime(q.job.totalMin)}</div></div>
                <IconButton label={`Remove ${q.job.name} from queue`} icon={<X size={16} />} onClick={() => s.removeFromQueue(q.qid)} />
              </div>
            ))}
          </Card>
        </div>
        <div>
          <Label>History</Label>
          <Card padding="none" className="divide-y divide-border">
            {s.history.slice(0, 6).map((h) => (
              <div key={h.hid} className="flex items-center gap-3 p-3">
                <div className="h-10 w-12 shrink-0 rounded-sm bg-surface-2"><ModelPreview kind={h.job.kind} color={h.job.color} label={h.job.name} /></div>
                <div className="min-w-0 flex-1"><div className="truncate text-sm">{h.job.name}</div><div className="text-xs text-text-2">{h.when} · {fmtTime(h.job.totalMin)}</div></div>
                <Badge tone={h.result === 'done' ? 'success' : 'danger'}>{h.result === 'done' ? 'Done' : 'Stopped'}</Badge>
              </div>
            ))}
          </Card>
        </div>
      </div>

      <Modal open={confirm} onClose={() => setConfirm(false)} title="Stop this print?" width="sm">
        <div className="p-5">
          <p className="text-sm text-text-2">{job?.name} will be cancelled and logged as stopped. This is a simulated printer.</p>
          <div className="mt-5 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setConfirm(false)}>Keep printing</Button>
            <Button variant="danger" onClick={() => { s.stop(); setConfirm(false) }}>Stop print</Button>
          </div>
        </div>
      </Modal>
    </Page>
  )
}
