import { useState } from 'react'
import { Check, ChevronRight, Loader2, Paperclip, Wrench } from 'lucide-react'
import { Avatar, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { Markdown } from '../lib/Markdown'
import type { ChatMessage, ToolCall } from '../mock/assistant'

function Tool({ t }: { t: ToolCall }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-md border border-border bg-sidebar text-sm">
      <button onClick={() => setOpen((o) => !o)} aria-expanded={open} className="flex min-h-[40px] w-full items-center gap-2 px-3 text-left">
        {t.status === 'running' ? <Loader2 size={14} className="animate-spin text-accent" /> : <Check size={14} className="text-success" />}
        <Wrench size={14} className="text-text-2" />
        <span className="flex-1 truncate">{t.name}</span>
        <ChevronRight size={14} className={cn('text-text-2 transition-transform duration-hover', open && 'rotate-90')} />
      </button>
      {open && <div className="border-t border-border px-3 py-2 font-mono text-xs text-text-2">{t.detail}</div>}
    </div>
  )
}

export function MessageView({ m, userName }: { m: ChatMessage; userName: string }) {
  if (m.role === 'user') {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] space-y-2 rounded-lg bg-surface-3 px-4 py-3 text-base">
          {m.attachments && m.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {m.attachments.map((a) => <span key={a} className="inline-flex items-center gap-1 rounded-full bg-surface-2 px-2 py-0.5 text-xs text-text-2"><Paperclip size={12} />{a}</span>)}
            </div>
          )}
          <p className="whitespace-pre-wrap">{m.text}</p>
          <span className="sr-only">{userName}</span>
        </div>
      </div>
    )
  }
  const thinking = m.streaming && m.text === ''
  return (
    <div className="flex gap-3">
      <Avatar name="Assistant" size={28} />
      <div className="min-w-0 flex-1 space-y-2">
        {m.tools && m.tools.length > 0 && <div className="space-y-1.5">{m.tools.map((t) => <Tool key={t.id} t={t} />)}</div>}
        {thinking && (
          <div className="flex items-center gap-2 text-sm text-text-2" role="status">
            <ClawdSlot state="thinking" anchor="inline" size={28} />
            Thinking<span className="animate-pulse">...</span>
          </div>
        )}
        {m.text && <div className="text-base leading-relaxed"><Markdown text={m.text} />{m.streaming && <span className="animate-pulse text-accent">▍</span>}</div>}
      </div>
    </div>
  )
}
