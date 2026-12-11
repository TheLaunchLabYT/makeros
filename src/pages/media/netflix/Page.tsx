import { useNavigate } from 'react-router-dom'
import { Info } from 'lucide-react'
import { Button, SimulatedTag } from '@/ui'
import { makeArt } from '../shared/art'
import { ListButton, NETFLIX_RED, PlayButton, Row } from './parts'
import { featured, rows, titleById, titles } from './mock/data'
import { useMyList } from './store'

export default function Page() {
  const nav = useNavigate()
  const { list } = useMyList()
  const f = featured
  return (
    <div className="h-full overflow-y-auto overscroll-contain pb-8">
      <div className="relative flex min-h-[18rem] items-end overflow-hidden bg-sidebar md:h-[min(52vh,26rem)]">
        <img src={makeArt(f.hue, f.variant, 'wide')} alt="" className="absolute inset-y-0 right-0 h-full w-full object-cover opacity-60 md:w-3/5" />
        <div className="relative z-10 max-w-xl p-4 md:p-8">
          <div className="mb-2 flex items-center gap-2 text-xs"><span className="font-serif text-lg tracking-wide" style={{ color: NETFLIX_RED }}>NETFLIX</span><SimulatedTag className="bg-bg/70" /></div>
          <h1 className="font-serif text-4xl md:text-5xl">{f.title}</h1>
          <p className="mt-2 text-xs text-text-2">{f.match}% match · {f.year} · {f.rating} · {f.runtime}</p>
          <p className="mt-2 line-clamp-3 text-sm md:text-base">{f.synopsis}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <PlayButton onClick={() => nav(`/netflix/watch/${f.id}`)} />
            <Button size="lg" icon={<Info size={18} />} onClick={() => nav('/netflix/title/' + f.id)}>More info</Button>
            <ListButton id={f.id} />
          </div>
        </div>
      </div>
      <div className="mt-6">
        {list.length > 0 && <Row title="My List" items={list.map(titleById).filter(Boolean) as typeof titles} />}
        {rows.map((r) => <Row key={r.id} title={r.title} items={r.ids.map((id) => titleById(id)!).filter(Boolean)} />)}
        <Row title="All titles" items={titles} />
      </div>
    </div>
  )
}
