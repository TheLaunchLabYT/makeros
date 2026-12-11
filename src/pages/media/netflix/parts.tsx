import { useNavigate } from 'react-router-dom'
import { Check, Play, Plus } from 'lucide-react'
import { Button, cn } from '@/ui'
import { makeArt } from '../shared/art'
import type { Title } from './mock/data'
import { useMyList } from './store'

/** Netflix identity colour (allowed inside this folder only). */
export const NETFLIX_RED = '#e50914'

export function TitleCard({ t, wide }: { t: Title; wide?: boolean }) {
  const nav = useNavigate()
  return (
    <button onClick={() => nav('/netflix/title/' + t.id)} aria-label={`${t.title}, ${t.kind} ${t.year}`}
      className={cn('group shrink-0 text-left', wide ? 'w-64' : 'w-52 md:w-60')}>
      <div className="relative aspect-video overflow-hidden rounded-md bg-surface-3 transition-transform duration-state group-hover:scale-[1.03] group-focus-visible:scale-[1.03]">
        <img src={makeArt(t.hue, t.variant, 'wide')} alt="" loading="lazy" className="h-full w-full object-cover" />
        <span className="absolute bottom-0 left-0 right-0 truncate bg-bg/70 px-2 py-1 font-serif text-sm">{t.title}</span>
      </div>
      <div className="mt-1 truncate text-xs text-text-2">{t.match}% match · {t.genres.join(' · ')}</div>
    </button>
  )
}

export function Row({ title, items }: { title: string; items: Title[] }) {
  return (
    <section className="mb-7">
      <h2 className="mb-2 px-4 font-serif text-xl md:px-8">{title}</h2>
      <div className="no-scrollbar flex gap-3 overflow-x-auto overscroll-contain px-4 pb-2 md:px-8">
        {items.map((t) => <TitleCard key={t.id} t={t} />)}
      </div>
    </section>
  )
}

export function ListButton({ id }: { id: string }) {
  const { list, toggle } = useMyList()
  const on = list.includes(id)
  return <Button size="lg" variant="secondary" icon={on ? <Check size={18} /> : <Plus size={18} />} onClick={() => toggle(id)}>{on ? 'In My List' : 'My List'}</Button>
}
export function PlayButton({ onClick, label = 'Play' }: { onClick: () => void; label?: string }) {
  return <Button size="lg" variant="primary" icon={<Play size={18} />} onClick={onClick}>{label}</Button>
}
