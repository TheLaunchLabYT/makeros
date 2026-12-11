import { useMemo, useState } from 'react'
import { ArrowUp, Check, ChevronDown, ChevronUp, Eye, EyeOff, Pencil, Sparkles, TerminalSquare, Printer, Boxes, Music2, Feather } from 'lucide-react'
import { Button, IconButton, SimulatedTag } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { useNav } from '@/router/useNav'
import { usePrefs } from '@/store/prefs'
import { user } from '@/mock/shared'
import { WIDGETS } from './widgets'

const launcher = [
  { label: 'Assistant', path: '/assistant', icon: Sparkles },
  { label: 'Development', path: '/dev', icon: TerminalSquare },
  { label: 'Printer Lab', path: '/printer', icon: Printer },
  { label: 'Models', path: '/library', icon: Boxes },
  { label: 'Spotify', path: '/spotify', icon: Music2 },
  { label: 'Quill', path: '/quill', icon: Feather },
]

function greeting(h: number) {
  return h < 5 ? 'Working late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'
}

export default function Page() {
  const { go } = useNav()
  const stored = usePrefs((s) => s.home.widgets)
  const setHomeWidgets = usePrefs((s) => s.setHomeWidgets)
  const [prompt, setPrompt] = useState('')
  const [editing, setEditing] = useState(false)
  const now = new Date()

  // keep only known ids, and append any known widget missing from prefs
  const list = useMemo(() => {
    const known = stored.filter((w) => WIDGETS[w.id])
    const missing = Object.keys(WIDGETS).filter((id) => !known.some((w) => w.id === id)).map((id) => ({ id, visible: true }))
    return [...known, ...missing]
  }, [stored])

  const move = (i: number, d: -1 | 1) => {
    const next = [...list]
    ;[next[i], next[i + d]] = [next[i + d], next[i]]
    setHomeWidgets(next)
  }
  const toggle = (i: number) => setHomeWidgets(list.map((w, j) => (j === i ? { ...w, visible: !w.visible } : w)))

  const submit = () => {
    const text = prompt.trim()
    if (text) go('/assistant', { prompt: text })
  }

  return (
    <div className="h-full overflow-y-auto overscroll-contain">
      <div className="mx-auto w-full max-w-5xl px-6 py-8 md:px-10">
        <section className="mx-auto flex max-w-2xl flex-col items-center pt-4 text-center md:pt-8">
          <div className="mb-4 flex items-center gap-3 text-accent"><Sparkles size={28} /><ClawdSlot state="idle" anchor="inline" size={40} /></div>
          <h1 className="font-serif text-4xl leading-tight">{greeting(now.getHours())}, {user.name}</h1>
          <p className="mt-2 text-sm text-text-2">{now.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' })}</p>

          <form
            className="mt-6 w-full rounded-lg border border-border bg-sidebar p-3 text-left focus-within:border-text-2"
            onSubmit={(e) => { e.preventDefault(); submit() }}
          >
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submit() } }}
              rows={2}
              aria-label="Ask the assistant"
              placeholder="How can I help you today?"
              className="w-full resize-none bg-transparent px-1 py-1 text-base text-text placeholder:text-text-2 focus:outline-none"
            />
            <div className="mt-2 flex items-center justify-between">
              <span className="flex items-center gap-2 text-xs text-text-2">Assistant <SimulatedTag /></span>
              <IconButton label="Send to assistant" icon={<ArrowUp size={18} />} active={!!prompt.trim()} onClick={submit} />
            </div>
          </form>

          <div className="mt-4 flex flex-wrap justify-center gap-2" role="group" aria-label="Quick launcher">
            {launcher.map((l) => (
              <button
                key={l.path}
                onClick={() => go(l.path)}
                className="inline-flex min-h-touch items-center gap-2 rounded-full border border-border px-4 text-sm text-text-2 transition-colors duration-hover hover:bg-surface-2 hover:text-text"
              >
                <l.icon size={16} />{l.label}
              </button>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-2xs font-medium uppercase tracking-wider text-text-2">Overview</h2>
            <Button size="sm" variant="ghost" icon={editing ? <Check size={14} /> : <Pencil size={14} />} onClick={() => setEditing((e) => !e)}>
              {editing ? 'Done' : 'Edit widgets'}
            </Button>
          </div>
          {editing && (
            <ul className="mb-4 divide-y divide-border rounded-lg border border-border bg-sidebar" aria-label="Widget order and visibility">
              {list.map((w, i) => (
                <li key={w.id} className="flex items-center gap-1 px-3 py-1">
                  <span className={w.visible ? 'flex-1 text-sm' : 'flex-1 text-sm text-text-2 line-through'}>{WIDGETS[w.id].label}</span>
                  <IconButton label={`Move ${WIDGETS[w.id].label} up`} icon={<ChevronUp size={16} />} onClick={() => move(i, -1)} disabled={i === 0} />
                  <IconButton label={`Move ${WIDGETS[w.id].label} down`} icon={<ChevronDown size={16} />} onClick={() => move(i, 1)} disabled={i === list.length - 1} />
                  <IconButton label={`${w.visible ? 'Hide' : 'Show'} ${WIDGETS[w.id].label}`} icon={w.visible ? <Eye size={16} /> : <EyeOff size={16} />} onClick={() => toggle(i)} />
                </li>
              ))}
            </ul>
          )}
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {list.filter((w) => w.visible).map((w) => <div key={w.id}>{WIDGETS[w.id].render()}</div>)}
          </div>
          {list.every((w) => !w.visible) && <p className="py-8 text-center text-sm text-text-2">All widgets are hidden. Use Edit widgets to bring some back.</p>}
        </section>
      </div>
    </div>
  )
}
