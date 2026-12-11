import { useNavigate } from 'react-router-dom'
import { Heart, Download } from 'lucide-react'
import { IconButton, Badge, cn } from '@/ui'
import { ModelPreview } from './ModelPreview'
import { fmtCount, fmtTime, type Model } from '../mock/models'
import { useLibrary } from '../library/store'

export function ModelCard({ model }: { model: Model }) {
  const nav = useNavigate()
  const saved = useLibrary((s) => s.saved.includes(model.id))
  const isLocal = useLibrary((s) => s.local.includes(model.id))
  const toggle = useLibrary((s) => s.toggleSaved)
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-sidebar transition-colors duration-hover hover:bg-surface-2">
      {/* stretched button instead of role=button on the card: keeps the Save button un-nested */}
      <button type="button" aria-label={`Open ${model.name}`} onClick={() => nav(`/library/model/${model.id}`)} className="absolute inset-0 z-0 rounded-lg" />
      <div className="pointer-events-none relative aspect-[4/3] bg-surface-2 p-2">
        <ModelPreview kind={model.kind} color={model.color} label={model.name} />
        {isLocal && <Badge tone="success" className="absolute left-2 top-2">Local</Badge>}
        <div className="pointer-events-auto absolute right-1 top-1 z-10">
          <IconButton
            label={saved ? `Remove ${model.name} from saved` : `Save ${model.name}`}
            icon={<Heart size={18} className={cn(saved && 'fill-accent text-accent')} />}
            onClick={() => toggle(model.id)}
          />
        </div>
      </div>
      <div className="pointer-events-none relative p-3">
        <div className="truncate text-sm font-medium">{model.name}</div>
        <div className="mt-0.5 truncate text-xs text-text-2">{model.author}</div>
        <div className="mt-2 flex items-center gap-3 text-xs text-text-2">
          <span className="inline-flex items-center gap-1"><Heart size={12} />{fmtCount(model.likes)}</span>
          <span className="inline-flex items-center gap-1"><Download size={12} />{fmtCount(model.downloads)}</span>
          <span className="ml-auto">{fmtTime(model.printMin)}</span>
        </div>
      </div>
    </div>
  )
}
