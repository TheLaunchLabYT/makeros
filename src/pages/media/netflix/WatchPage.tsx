import { useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, SkipForward } from 'lucide-react'
import { Button, EmptyState, IconButton } from '@/ui'
import { FakePlayer } from '../shared/FakePlayer'
import { titleById } from './mock/data'

/** Player layout: fake player + title bar + next-episode action. */
export default function WatchPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const nav = useNavigate()
  const t = titleById(id)
  if (!t) return <EmptyState title="Title not found" />
  const epN = Number(params.get('ep') ?? 1)
  const ep = t.episodes?.find((e) => e.n === epN) ?? t.episodes?.[0]
  const next = t.episodes?.find((e) => e.n === (ep?.n ?? 0) + 1)
  const duration = ep?.duration ?? t.duration
  const name = ep ? `${t.title}: S1 E${ep.n} “${ep.title}”` : t.title
  return (
    <div className="flex h-full flex-col bg-black">
      <div className="flex shrink-0 items-center gap-2 px-3 py-2">
        <IconButton label="Back" icon={<ArrowLeft size={20} />} onClick={() => nav(`/netflix/title/${t.id}`)} />
        <span className="truncate text-sm">{name}</span>
        <div className="flex-1" />
        {next && <Button size="sm" icon={<SkipForward size={14} />} onClick={() => nav(`/netflix/watch/${t.id}?ep=${next.n}`)}>Next episode</Button>}
      </div>
      <div className="flex min-h-0 flex-1 items-center justify-center px-3 pb-3">
        <FakePlayer key={name} title={name} subtitle="[Simulated subtitles]" duration={duration} hue={t.hue + (ep?.n ?? 0) * 9} variant={t.variant} className="max-h-full max-w-[calc((100vh-9rem)*16/9)] border-0" />
      </div>
    </div>
  )
}
