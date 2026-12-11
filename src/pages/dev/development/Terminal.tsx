import { useEffect, useRef } from 'react'
import { Button, SimulatedTag, cn } from '@/ui'
import { useNotify } from '@/store/notify'
import { useTypewriter } from '../lib/useTypewriter'
import type { Session, TermKind } from '../mock/dev'

const tone: Record<TermKind, string> = {
  prompt: 'text-text',
  out: 'text-text-2',
  tool: 'text-info',
  ok: 'text-success',
  warn: 'text-warning',
  ask: 'text-warning',
}
const prefix: Record<TermKind, string> = { prompt: '', out: '', tool: '● ', ok: '✓ ', warn: '! ', ask: '? ' }

export function Terminal({ session }: { session: Session }) {
  const notify = useNotify((s) => s.push)
  const { shown, done } = useTypewriter(session.term.map((l) => l.text), session.status === 'running')
  const endRef = useRef<HTMLDivElement>(null)
  useEffect(() => { endRef.current?.scrollIntoView({ block: 'end' }) }, [shown.length])
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between gap-2 px-3 pb-2 pt-3">
        <span className="text-2xs uppercase tracking-wider text-text-2">Terminal preview</span>
        <SimulatedTag />
      </div>
      <div className="mx-3 mb-3 min-h-0 flex-1 overflow-y-auto overscroll-contain rounded-md border border-border bg-bg p-3 font-mono text-xs leading-6">
        {shown.map((t, i) => (
          <div key={i} className={cn('whitespace-pre-wrap break-words', tone[session.term[i].kind])}>{prefix[session.term[i].kind]}{t}</div>
        ))}
        {session.status === 'running' && done && <div className="text-text-2">Working<span className="animate-pulse">▍</span></div>}
        {session.status === 'waiting' && (
          <div className="mt-3 flex gap-2">
            <Button size="sm" variant="primary" onClick={() => notify({ title: 'Approved (simulated)', body: 'Nothing was installed.' })}>Allow</Button>
            <Button size="sm" onClick={() => notify({ title: 'Denied (simulated)' })}>Deny</Button>
          </div>
        )}
        <div ref={endRef} />
      </div>
    </div>
  )
}
