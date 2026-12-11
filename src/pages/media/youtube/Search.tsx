import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { EmptyState } from '@/ui'
import { Frame } from './Frame'
import { VideoRow } from './parts'
import { videos } from './mock/data'

export default function Search() {
  const [params] = useSearchParams()
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const res = videos.filter((v) => !q || (v.title + v.channel + v.category + v.description).toLowerCase().includes(q))
  return (
    <Frame>
      <h1 className="mb-4 font-serif text-2xl">{q ? `Results for “${params.get('q')}”` : 'All videos'}</h1>
      {res.length ? <div className="flex max-w-4xl flex-col gap-3">{res.map((v) => <VideoRow key={v.id} v={v} />)}</div>
        : <EmptyState icon={<SearchX size={32} />} title="No videos found" description="Try “print”, “code” or “soldering”." />}
    </Frame>
  )
}
