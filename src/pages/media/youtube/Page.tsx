import { useState } from 'react'
import { Tabs } from '@/ui'
import { Frame } from './Frame'
import { VideoCard } from './parts'
import { categories, videos } from './mock/data'

export default function Page() {
  const [cat, setCat] = useState('All')
  const list = cat === 'All' ? videos : videos.filter((v) => v.category === cat)
  return (
    <Frame>
      <h1 className="sr-only">YouTube</h1>
      <Tabs className="mb-5" value={cat} onChange={setCat} items={categories.map((c) => ({ value: c, label: c }))} />
      <div className="grid grid-cols-1 gap-x-4 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {list.map((v) => <VideoCard key={v.id} v={v} />)}
      </div>
    </Frame>
  )
}
