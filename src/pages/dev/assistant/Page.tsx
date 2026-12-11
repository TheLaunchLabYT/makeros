import { useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowUp, FolderOpen, Paperclip, Plus, Search, Square, X } from 'lucide-react'
import { Button, IconButton, Input, Menu, Select, SimulatedTag, TextArea, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { projects, user } from '@/mock/shared'
import { assistantModels } from '../mock/assistant'
import { MessageView } from './MessageView'
import { useAssistant } from './store'

const mockFiles = ['notes.md', 'enclosure_v3.3mf', 'screenshot.png']

export default function Page() {
  const { convId } = useParams()
  const nav = useNavigate()
  const location = useLocation()
  const { conversations, generating, newConversation, send, stop, setModel, setProject } = useAssistant()
  const [query, setQuery] = useState('')
  const [draft, setDraft] = useState('')
  const [attached, setAttached] = useState<string[]>([])
  const endRef = useRef<HTMLDivElement>(null)
  const handled = useRef<string | null>(null)

  const current = conversations.find((c) => c.id === convId)
  const filtered = useMemo(() => conversations.filter((c) => c.title.toLowerCase().includes(query.toLowerCase())), [conversations, query])
  const busy = generating !== null
  const generatingHere = generating === convId

  // Prompt handed over from Home via nav state: { prompt } -> start a new conversation.
  useEffect(() => {
    const st = location.state as { prompt?: string; text?: string } | null
    const prompt = st?.prompt ?? st?.text
    if (prompt && handled.current !== location.key && !convId) {
      handled.current = location.key
      const id = newConversation()
      nav(`/assistant/${id}`, { replace: true })
      send(id, prompt, [])
    }
  }, [location, convId, newConversation, nav, send])

  const last = current?.messages[current.messages.length - 1]
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [current?.messages.length, last?.text.length, last?.tools?.length])

  const submit = () => {
    const text = draft.trim()
    if (!text || busy) return
    let id = convId
    if (!current) { id = newConversation(); nav(`/assistant/${id}`) }
    send(id!, text, attached)
    setDraft(''); setAttached([])
  }
  const showList = !convId
  const chip = current?.project ?? 'No project'

  return (
    <div className="flex h-full min-h-0">
      <aside className={cn('min-h-0 shrink-0 flex-col border-r border-border bg-sidebar/60 md:flex md:w-[270px]', showList ? 'flex w-full' : 'hidden')}>
        <div className="space-y-3 px-3 pb-2 pt-4">
          <div className="flex items-center justify-between px-1">
            <h1 className="font-serif text-2xl">Assistant</h1>
            <IconButton label="New conversation" icon={<Plus size={18} />} onClick={() => nav(`/assistant/${newConversation()}`)} />
          </div>
          <Input icon={<Search size={16} />} placeholder="Search conversations" aria-label="Search conversations" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <nav aria-label="Conversations" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
          {filtered.map((c) => (
            <button key={c.id} onClick={() => nav(`/assistant/${c.id}`)} aria-current={c.id === convId} className={cn('flex min-h-[52px] w-full flex-col justify-center rounded-md px-3 py-1.5 text-left transition-colors duration-hover hover:bg-surface-2', c.id === convId && 'bg-surface-3')}>
              <span className="truncate text-sm">{c.title}</span>
              <span className="text-xs text-text-2">{c.updated}</span>
            </button>
          ))}
          {filtered.length === 0 && <p className="px-3 py-6 text-center text-sm text-text-2">No conversations found.</p>}
        </nav>
      </aside>

      <section className={cn('min-h-0 min-w-0 flex-1 flex-col', showList ? 'hidden md:flex' : 'flex')}>
        <header className="flex items-center gap-2 border-b border-border px-4 py-2 md:px-6">
          <IconButton className="md:hidden" label="Back to conversations" icon={<ArrowLeft size={18} />} onClick={() => nav('/assistant')} />
          <div className="min-w-0 flex-1 truncate font-serif text-lg">{current?.title ?? 'New conversation'}</div>
          <SimulatedTag />
          {current && <Select label="Model" value={current.model} options={assistantModels} onChange={(v) => setModel(current.id, v)} />}
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-6 md:px-6">
            {(!current || current.messages.length === 0) ? (
              <div className="flex flex-col items-center gap-3 py-16 text-center">
                <ClawdSlot state="idle" anchor="inline" size={56} />
                <h2 className="font-serif text-3xl">How can I help, {user.name}?</h2>
                <p className="max-w-md text-sm text-text-2">Replies here are scripted. Try asking about printing, code, or planning your day.</p>
              </div>
            ) : current.messages.map((m) => <MessageView key={m.id} m={m} userName={user.name} />)}
            <div ref={endRef} />
          </div>
        </div>

        <div className="px-4 pb-4 md:px-6">
          <div className="mx-auto w-full max-w-3xl rounded-lg border border-border bg-surface-2 p-2">
            {attached.length > 0 && (
              <div className="flex flex-wrap gap-2 px-1 pb-2">
                {attached.map((a) => (
                  <span key={a} className="inline-flex items-center gap-1 rounded-full bg-surface-3 py-0.5 pl-2 pr-1 text-xs"><Paperclip size={12} />{a}
                    <button aria-label={`Remove ${a}`} onClick={() => setAttached((l) => l.filter((x) => x !== a))} className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-surface-2"><X size={12} /></button>
                  </span>
                ))}
              </div>
            )}
            <TextArea
              aria-label="Message" rows={2} value={draft} placeholder="Message the assistant..."
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
              className="border-transparent bg-transparent"
            />
            <div className="flex items-center gap-1">
              <Menu up trigger={({ toggle }) => <IconButton label="Attach file (simulated)" icon={<Paperclip size={18} />} onClick={toggle} />}
                items={mockFiles.map((f) => ({ label: f, onSelect: () => setAttached((l) => (l.includes(f) ? l : [...l, f])) }))} />
              {current && (
                <Menu up trigger={({ toggle }) => (
                  <button onClick={toggle} className="inline-flex h-10 items-center gap-2 rounded-md px-3 text-sm text-text-2 transition-colors duration-hover hover:bg-surface-3">
                    <FolderOpen size={14} />{chip}
                  </button>
                )}
                  items={[{ label: 'No project', onSelect: () => setProject(current.id, null) }, ...projects.map((p) => ({ label: p.name, onSelect: () => setProject(current.id, p.name) }))]} />
              )}
              <div className="flex-1" />
              {generatingHere
                ? <Button variant="secondary" icon={<Square size={14} />} onClick={stop}>Stop</Button>
                : <Button variant="primary" icon={<ArrowUp size={16} />} disabled={!draft.trim() || busy} onClick={submit}>Send</Button>}
            </div>
          </div>
          <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-text-2">Simulated assistant. No real model or API is used.</p>
        </div>
      </section>
    </div>
  )
}
