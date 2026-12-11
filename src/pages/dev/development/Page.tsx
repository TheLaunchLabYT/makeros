import { useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Bot, FolderGit2, GitBranch, MessageSquareText, Plus } from 'lucide-react'
import { Badge, Button, Card, IconButton, Modal, SimulatedTag, Tabs, cn } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'
import { activityFeed, activityStats, recentProjects, sessions as seed, treeFor, type Session, type SessionStatus } from '../mock/dev'
import { Explorer } from './Explorer'
import { NewSessionModal } from './NewSessionModal'
import { Terminal } from './Terminal'

const statusTone: Record<SessionStatus, 'success' | 'warning' | 'neutral'> = { running: 'success', waiting: 'warning', done: 'neutral' }
const statusLabel: Record<SessionStatus, string> = { running: 'Running', waiting: 'Needs input', done: 'Done' }

function SessionRow({ s, active, onClick }: { s: Session; active: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-current={active} className={cn('flex min-h-[56px] w-full flex-col gap-1 rounded-md px-3 py-2 text-left transition-colors duration-hover hover:bg-surface-2', active && 'bg-surface-3')}>
      <span className="flex items-center justify-between gap-2">
        <span className="min-w-0 truncate text-sm font-medium">{s.title}</span>
        <Badge className="shrink-0 whitespace-nowrap" tone={statusTone[s.status]}>{statusLabel[s.status]}</Badge>
      </span>
      <span className="truncate text-xs text-text-2">{s.project} · {s.started}</span>
    </button>
  )
}

export default function Page() {
  const { id } = useParams()
  const nav = useNavigate()
  const [list, setList] = useState<Session[]>(seed)
  const [modal, setModal] = useState(false)
  const [chatgpt, setChatgpt] = useState(false)
  const [tab, setTab] = useState('terminal')
  const selected = list.find((s) => s.id === id)
  const current = selected ?? (id ? undefined : list[0])
  const tree = useMemo(() => (current ? treeFor(current.project) : []), [current])
  // narrow screens: list OR detail, wide: both
  const showDetail = Boolean(id)

  const create = (title: string, project: string) => {
    const ns: Session = {
      id: `s${Date.now()}`, title, project, branch: 'main', status: 'running', started: 'just now', model: 'Sonnet 5.5',
      summary: 'Starting up...',
      term: [{ kind: 'prompt', text: `> ${title}` }, { kind: 'tool', text: 'Read README.md' }, { kind: 'out', text: 'Looking around the project before making changes...' }],
    }
    setList((l) => [ns, ...l])
    nav(`/dev/session/${ns.id}`)
  }

  return (
    <div className="flex h-full min-h-0">
      <aside className={cn('min-h-0 shrink-0 flex-col border-r border-border bg-sidebar/60 md:flex md:w-[280px]', showDetail ? 'hidden' : 'flex w-full')}>
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-4">
          <h1 className="font-serif text-2xl">Development</h1>
          <IconButton label="New session" icon={<Plus size={18} />} onClick={() => setModal(true)} />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-2 pb-3">
          <div className="px-2 pb-1 pt-2 text-2xs uppercase tracking-wider text-text-2">Claude Code sessions</div>
          {list.map((s) => <SessionRow key={s.id} s={s} active={current?.id === s.id && showDetail} onClick={() => nav(`/dev/session/${s.id}`)} />)}
          <Button className="mt-2 w-full" icon={<Plus size={16} />} onClick={() => setModal(true)}>New session</Button>

          <div className="px-2 pb-1 pt-5 text-2xs uppercase tracking-wider text-text-2">Recent projects</div>
          {recentProjects.map((p) => (
            <div key={p.id} className="flex min-h-[48px] items-center gap-3 rounded-md px-3 py-1.5">
              <FolderGit2 size={16} className="shrink-0 text-text-2" />
              <div className="min-w-0"><div className="truncate text-sm">{p.name}</div><div className="truncate text-xs text-text-2">{p.opened}</div></div>
            </div>
          ))}

          <div className="px-2 pb-1 pt-5 text-2xs uppercase tracking-wider text-text-2">Other workspaces</div>
          <button onClick={() => setChatgpt(true)} className="flex min-h-[56px] w-full items-center gap-3 rounded-md px-3 py-2 text-left transition-colors duration-hover hover:bg-surface-2">
            <MessageSquareText size={18} className="shrink-0 text-text-2" />
            <span className="min-w-0 flex-1"><span className="block text-sm">ChatGPT workspace</span><span className="block text-xs text-text-2">Mock entry</span></span>
            <SimulatedTag />
          </button>
        </div>
      </aside>

      <section className={cn('min-h-0 min-w-0 flex-1 flex-col', showDetail ? 'flex' : 'hidden md:flex')}>
        {!current ? (
          <div className="m-auto text-sm text-text-2">Session not found.</div>
        ) : (
          <>
            <header className="flex items-start gap-3 border-b border-border px-4 py-3 md:px-6">
              <IconButton className="md:hidden" label="Back to sessions" icon={<ArrowLeft size={18} />} onClick={() => nav('/dev')} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="truncate font-serif text-xl">{current.title}</h2>
                  <Badge tone={statusTone[current.status]}>{statusLabel[current.status]}</Badge>
                  <SimulatedTag />
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-text-2">
                  <span className="inline-flex items-center gap-1"><FolderGit2 size={13} />{current.project}</span>
                  <span className="inline-flex items-center gap-1"><GitBranch size={13} />{current.branch}</span>
                  <span className="inline-flex items-center gap-1"><Bot size={13} />{current.model}</span>
                </div>
                <p className="mt-1 text-sm text-text-2">{current.summary}</p>
              </div>
              <ClawdSlot state={current.status === 'running' ? 'working' : current.status === 'done' ? 'celebrating' : 'idle'} anchor="inline" size={40} />
            </header>

            <div className="px-4 pt-2 lg:hidden"><Tabs items={[{ value: 'terminal', label: 'Terminal' }, { value: 'files', label: 'Files' }]} value={tab} onChange={setTab} /></div>
            <div className="flex min-h-0 flex-1">
              <div className={cn('min-h-0 shrink-0 border-r border-border lg:block lg:w-[240px]', tab === 'files' ? 'block flex-1' : 'hidden')}>
                <Explorer key={current.project} tree={tree} root={current.project} />
              </div>
              <div className={cn('min-h-0 min-w-0 flex-1 flex-col lg:flex', tab === 'terminal' ? 'flex' : 'hidden')}>
                <Terminal key={current.id} session={current} />
              </div>
            </div>

            <footer className="border-t border-border px-4 py-3 md:px-6">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                {activityStats.map((a) => (
                  <div key={a.label}><div className="text-sm font-medium">{a.value}</div><div className="text-2xs uppercase tracking-wider text-text-2">{a.label}</div></div>
                ))}
                <div className="hidden min-w-0 flex-1 truncate text-right text-xs text-text-2 xl:block">{activityFeed[0].text} · {activityFeed[0].when}</div>
              </div>
            </footer>
          </>
        )}
      </section>

      <NewSessionModal open={modal} onClose={() => setModal(false)} onCreate={create} />
      <Modal open={chatgpt} onClose={() => setChatgpt(false)} title="ChatGPT workspace" width="sm">
        <Card padding="md" className="space-y-3 text-sm">
          <SimulatedTag />
          <p className="text-text-2">This is a mock entry point. No ChatGPT account is connected and nothing is sent anywhere. A future version could open a separate workspace here.</p>
          <Button variant="primary" onClick={() => setChatgpt(false)}>Got it</Button>
        </Card>
      </Modal>
    </div>
  )
}
