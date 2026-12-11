import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Heart, Download, Printer, Check } from 'lucide-react'
import { Page, Button, Badge, EmptyState, SimulatedTag, cn } from '@/ui'
import { useNotify } from '@/store/notify'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { fmtCount, fmtTime, modelById, models } from '../mock/models'
import { ModelPreview } from '../components/ModelPreview'
import { ModelCard } from '../components/ModelCard'
import { useLibrary } from './store'
import { usePrinter } from '../printer/store'

export default function ModelDetail() {
  const { id = '' } = useParams()
  const nav = useNavigate()
  const push = useNotify((s) => s.push)
  const saved = useLibrary((s) => s.saved.includes(id))
  const isLocal = useLibrary((s) => s.local.includes(id))
  const { toggleSaved, addLocal } = useLibrary.getState()
  const enqueue = usePrinter((s) => s.enqueue)
  const m = modelById(id)

  if (!m) {
    return <Page><EmptyState title="Model not found" description="It may have been removed." action={<Button onClick={() => nav('/library')}>Back to library</Button>} /></Page>
  }
  const rows: [string, string][] = [
    ['Material', m.material], ['Print time', fmtTime(m.printMin)], ['Weight', `${m.weightG} g`],
    ['Supports', m.supports ? 'Required' : 'None'], ['Plate', m.plate], ['Layer height', m.layerHeight], ['Nozzle', '0.4 mm'], ['Updated', m.updated],
  ]
  const related = models.filter((x) => x.id !== m.id && x.category === m.category).slice(0, 4)

  return (
    <Page>
      <Button variant="ghost" size="sm" icon={<ArrowLeft size={16} />} onClick={() => nav('/library')} className="-ml-3 mb-4">Model Library</Button>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="relative aspect-[4/3] rounded-lg border border-border bg-sidebar p-6">
          <ModelPreview kind={m.kind} color={m.color} label={m.name} />
          <span className="absolute left-3 top-3"><Badge>Isometric preview</Badge></span>
          <span className="absolute bottom-2 right-3"><ClawdSlot state="inspecting" anchor="inline" size={40} /></span>
        </div>
        <div className="min-w-0">
          <h1 className="font-serif text-3xl leading-tight">{m.name}</h1>
          <p className="mt-1 text-sm text-text-2">by {m.author} · {m.category}</p>
          <div className="mt-2 flex items-center gap-4 text-sm text-text-2">
            <span className="inline-flex items-center gap-1"><Heart size={14} />{fmtCount(m.likes)}</span>
            <span className="inline-flex items-center gap-1"><Download size={14} />{fmtCount(m.downloads)}</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">{m.description}</p>
          <div className="mt-3 flex flex-wrap gap-2">{m.tags.map((t) => <Badge key={t}>#{t}</Badge>)}</div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <Button variant="primary" icon={<Printer size={16} />} onClick={() => { enqueue(m.id); push({ title: 'Added to print queue', body: `${m.name} · Bambu Lab X2D`, tone: 'success' }) }}>Print on X2D</Button>
            <Button icon={isLocal ? <Check size={16} /> : <Download size={16} />} disabled={isLocal} onClick={() => { addLocal(m.id); push({ title: 'Downloaded', body: `${m.name} is now in Local.`, tone: 'success' }) }}>{isLocal ? 'Downloaded' : 'Download'}</Button>
            <Button icon={<Heart size={16} className={cn(saved && 'fill-accent text-accent')} />} aria-pressed={saved} onClick={() => toggleSaved(m.id)}>{saved ? 'Saved' : 'Save'}</Button>
            <SimulatedTag />
          </div>
        </div>
      </div>

      <h2 className="mt-8 text-2xs font-medium uppercase tracking-wider text-text-2">Print info</h2>
      <dl className="mt-2 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-4">
        {rows.map(([k, v]) => (
          <div key={k} className="bg-sidebar p-3"><dt className="text-xs text-text-2">{k}</dt><dd className="mt-0.5 text-sm font-medium">{v}</dd></div>
        ))}
      </dl>

      {related.length > 0 && (
        <>
          <h2 className="mt-8 text-2xs font-medium uppercase tracking-wider text-text-2">More in {m.category}</h2>
          <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{related.map((r) => <ModelCard key={r.id} model={r} />)}</div>
        </>
      )}
    </Page>
  )
}
