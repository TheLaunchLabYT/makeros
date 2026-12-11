import { useMemo, useState } from 'react'
import { Search, ArrowLeft } from 'lucide-react'
import { Page, Input, Tabs, Select, Button, EmptyState, Card, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { CATEGORIES, collections, models, type Collection } from '../mock/models'
import { ModelCard } from '../components/ModelCard'
import { ModelPreview } from '../components/ModelPreview'
import { useLibrary } from './store'

type Tab = 'discover' | 'saved' | 'local' | 'collections'
type Sort = 'trending' | 'newest' | 'downloads'
const TABS = [
  { value: 'discover', label: 'Discover' }, { value: 'saved', label: 'Saved' },
  { value: 'local', label: 'Local' }, { value: 'collections', label: 'Collections' },
]
const SORTS = [{ value: 'trending', label: 'Trending' }, { value: 'downloads', label: 'Most downloaded' }, { value: 'newest', label: 'Newest' }]
const grid = 'grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4'

export default function Page_() {
  const [tab, setTab] = useState<Tab>('discover')
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState<Sort>('trending')
  const [open, setOpen] = useState<Collection | null>(null)
  const saved = useLibrary((s) => s.saved)
  const local = useLibrary((s) => s.local)

  const list = useMemo(() => {
    let l = models.slice()
    if (tab === 'saved') l = l.filter((m) => saved.includes(m.id))
    if (tab === 'local') l = l.filter((m) => local.includes(m.id))
    if (tab === 'collections' && open) l = open.modelIds.map((id) => models.find((m) => m.id === id)!).filter(Boolean)
    if (cat !== 'All') l = l.filter((m) => m.category === cat)
    const s = q.trim().toLowerCase()
    if (s) l = l.filter((m) => [m.name, m.author, m.category, ...m.tags].some((t) => t.toLowerCase().includes(s)))
    if (sort === 'trending') l.sort((a, b) => b.likes - a.likes)
    if (sort === 'downloads') l.sort((a, b) => b.downloads - a.downloads)
    if (sort === 'newest') l.sort((a, b) => Number(b.updated.includes('Yesterday')) - Number(a.updated.includes('Yesterday')) || a.printMin - b.printMin)
    return l
  }, [tab, q, cat, sort, saved, local, open])

  const showGrid = tab !== 'collections' || open
  return (
    <Page
      title="Model Library"
      subtitle="Browse, save and send models to your printer."
      actions={<ClawdSlot state="inspecting" anchor="inline" size={40} />}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex-1"><Input icon={<Search size={16} />} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search models, makers or tags" aria-label="Search models" /></div>
        <Select label="Sort models" value={sort} options={SORTS} onChange={(v) => setSort(v as Sort)} />
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar" role="group" aria-label="Categories">
        {CATEGORIES.map((c) => (
          <button
            key={c} onClick={() => setCat(c)} aria-pressed={cat === c}
            className={cn('h-10 shrink-0 rounded-full border px-4 text-sm transition-colors duration-hover',
              cat === c ? 'border-accent/50 bg-accent/15 text-accent' : 'border-border text-text-2 hover:bg-surface-2 hover:text-text')}
          >{c}</button>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3 border-b border-border pb-2">
        <Tabs items={TABS} value={tab} onChange={(v) => { setTab(v as Tab); setOpen(null) }} />
        <span className="ml-auto hidden text-xs text-text-2 sm:inline">{showGrid ? `${list.length} models` : `${collections.length} collections`}</span>
      </div>

      <div className="mt-5">
        {tab === 'collections' && open && (
          <div className="mb-4 flex items-center gap-3">
            <Button variant="ghost" size="sm" icon={<ArrowLeft size={16} />} onClick={() => setOpen(null)}>Collections</Button>
            <div><div className="font-medium">{open.name}</div><div className="text-xs text-text-2">{open.description}</div></div>
          </div>
        )}
        {showGrid ? (
          list.length ? (
            <div className={grid}>{list.map((m) => <ModelCard key={m.id} model={m} />)}</div>
          ) : (
            <EmptyState title={tab === 'saved' ? 'Nothing saved yet' : tab === 'local' ? 'No local models' : 'No models match'} description={tab === 'discover' || open ? 'Try another search or category.' : 'Use the heart or Download on a model to add it here.'} />
          )
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {collections.map((c) => (
              <Card key={c.id} padding="sm" onClick={() => setOpen(c)} aria-label={`Open collection ${c.name}`}>
                <div className="grid grid-cols-4 gap-2">
                  {c.modelIds.slice(0, 4).map((id) => {
                    const m = models.find((x) => x.id === id)!
                    return <div key={id} className="aspect-square rounded-sm bg-surface-2 p-1"><ModelPreview kind={m.kind} color={m.color} label={m.name} /></div>
                  })}
                </div>
                <div className="mt-3 text-sm font-medium">{c.name}</div>
                <div className="text-xs text-text-2">{c.modelIds.length} models · {c.description}</div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}
