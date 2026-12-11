import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Bell, Share2, ThumbsUp } from 'lucide-react'
import { Avatar, Button, EmptyState } from '@/ui'
import { fmtCount } from '../shared/format'
import { FakePlayer } from '../shared/FakePlayer'
import { Frame } from './Frame'
import { VideoRow } from './parts'
import { comments, videoById, videos } from './mock/data'
import { useYoutube } from './store'
import { useNotify } from '@/store/notify'

export default function Watch() {
  const { id = '' } = useParams()
  const v = videoById(id)
  const { subscribed, liked, toggleSub, toggleLike, addHistory } = useYoutube()
  const push = useNotify((s) => s.push)
  const [more, setMore] = useState(false)
  useEffect(() => { if (v) addHistory(v.id) }, [v, addHistory])
  if (!v) return <Frame><EmptyState title="Video not found" /></Frame>
  const up = videos.filter((x) => x.id !== v.id)
  const likes = Math.round(v.views / 38) + (liked[v.id] ? 1 : 0)
  return (
    <Frame>
      <div className="flex flex-col gap-6 lg:flex-row">
        <div className="min-w-0 flex-1">
          <FakePlayer key={v.id} title={v.title} duration={v.duration} hue={v.hue} variant={v.variant} />
          <h1 className="mt-3 text-lg font-medium leading-snug">{v.title}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3">
            <Avatar name={v.channel} size={40} />
            <div className="mr-2"><div className="text-sm font-medium">{v.channel}</div><div className="text-xs text-text-2">{fmtCount(v.views / 9)} subscribers</div></div>
            <Button size="sm" variant={subscribed[v.channel] ? 'secondary' : 'primary'} icon={subscribed[v.channel] ? <Bell size={14} /> : undefined} onClick={() => toggleSub(v.channel)}>
              {subscribed[v.channel] ? 'Subscribed' : 'Subscribe'}
            </Button>
            <div className="flex-1" />
            <Button size="sm" icon={<ThumbsUp size={14} />} className={liked[v.id] ? 'text-accent' : ''} onClick={() => toggleLike(v.id)}>{fmtCount(likes)}</Button>
            <Button size="sm" icon={<Share2 size={14} />} onClick={() => push({ title: 'Share is simulated', body: 'Nothing was sent.' })}>Share</Button>
          </div>
          <div className="mt-4 rounded-lg bg-surface-2 p-3 text-sm">
            <div className="text-xs font-medium">{fmtCount(v.views)} views · {v.ago}</div>
            <p className={'mt-1 text-text-2 ' + (more ? '' : 'line-clamp-2')}>{v.description}</p>
            <button aria-expanded={more} className="mt-1 inline-flex min-h-10 items-center text-xs font-medium" onClick={() => setMore((m) => !m)}>{more ? 'Show less' : 'Show more'}</button>
          </div>
          <h2 className="mb-3 mt-6 text-base font-medium">{comments.length} comments</h2>
          <ul className="flex flex-col gap-4">
            {comments.map((c) => (
              <li key={c.id} className="flex gap-3"><Avatar name={c.user} size={32} />
                <div><div className="text-xs"><span className="font-medium">@{c.user}</span> <span className="text-text-2">{c.ago}</span></div>
                  <p className="text-sm">{c.text}</p><div className="mt-1 text-xs text-text-2">{c.likes} likes</div></div>
              </li>
            ))}
          </ul>
        </div>
        <aside className="flex w-full flex-col gap-2 lg:w-96" aria-label="Up next">
          <h2 className="text-sm font-medium text-text-2">Up next</h2>
          {up.slice(0, 8).map((x) => <VideoRow key={x.id} v={x} compact />)}
        </aside>
      </div>
    </Frame>
  )
}
