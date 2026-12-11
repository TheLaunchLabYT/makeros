import { History as HistoryIcon } from 'lucide-react'
import { Button, EmptyState } from '@/ui'
import { Frame } from './Frame'
import { VideoRow } from './parts'
import { videoById } from './mock/data'
import { useYoutube } from './store'

export default function History() {
  const { history, clearHistory } = useYoutube()
  const list = history.map(videoById).filter(Boolean) as NonNullable<ReturnType<typeof videoById>>[]
  return (
    <Frame>
      <div className="mb-4 flex max-w-4xl items-center justify-between">
        <h1 className="font-serif text-2xl">Watch history</h1>
        {list.length > 0 && <Button size="sm" onClick={clearHistory}>Clear history</Button>}
      </div>
      {list.length ? <div className="flex max-w-4xl flex-col gap-3">{list.map((v) => <VideoRow key={v.id} v={v} />)}</div>
        : <EmptyState icon={<HistoryIcon size={32} />} title="Nothing watched yet" description="Videos you open will show up here." />}
    </Frame>
  )
}
