import { Feather, PenLine, BookOpen, Sparkles, Lock } from 'lucide-react'
import { Badge } from '@/ui'
import { ClawdSlot } from '@/clawd/ClawdSlot'

/**
 * Quill landing placeholder. Own identity (purple + Lora-style serif stack via system fonts),
 * scoped to this file. No Quill functionality; this is only a "coming soon" page.
 */
const quill = {
  ink: '#B9A4F5',      // quill violet
  deep: '#1D1830',     // tinted background
  card: '#26203F',
  line: '#3A3160',
  paper: '#EDE8FA',
  muted: '#A79FC4',
}

const ideas = [
  { icon: PenLine, title: 'Write', text: 'A calm, distraction-free editor for notes and long-form drafts.' },
  { icon: BookOpen, title: 'Keep', text: 'A library of your writing, searchable and always one tap away.' },
  { icon: Sparkles, title: 'Shape', text: 'Optional AI help to outline, rephrase and tidy, only when you ask.' },
]

export default function Page() {
  return (
    <div className="page-enter h-full overflow-y-auto overscroll-contain" style={{ background: quill.deep, color: quill.paper }}>
      <div className="mx-auto flex min-h-full w-full max-w-3xl flex-col items-center justify-center px-6 py-12 text-center md:px-10">
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full" style={{ background: quill.card, border: `1px solid ${quill.line}`, color: quill.ink }}>
          <Feather size={30} />
        </div>
        <h1 className="text-5xl leading-tight" style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontStyle: 'italic', letterSpacing: '0.01em' }}>Quill</h1>
        <p className="mt-3 max-w-md text-base" style={{ color: quill.muted }}>
          Your quiet corner for writing. Notes, drafts and ideas, kept close to the rest of your workshop.
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm" style={{ border: `1px solid ${quill.line}`, color: quill.ink }}>
          <Lock size={14} /> Coming to MakerOS
        </div>

        <div className="mt-10 grid w-full gap-4 text-left sm:grid-cols-3">
          {ideas.map((i) => (
            <div key={i.title} className="rounded-lg p-4" style={{ background: quill.card, border: `1px solid ${quill.line}` }}>
              <i.icon size={20} style={{ color: quill.ink }} />
              <h2 className="mt-3 text-base" style={{ fontFamily: 'Georgia, serif' }}>{i.title}</h2>
              <p className="mt-1 text-sm" style={{ color: quill.muted }}>{i.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex items-center gap-3">
          <ClawdSlot state="reading" anchor="inline" size={40} />
          <Badge tone="neutral">Placeholder · no Quill features yet</Badge>
        </div>
      </div>
    </div>
  )
}
