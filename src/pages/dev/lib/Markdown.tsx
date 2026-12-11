import type { ReactNode } from 'react'

/** Tiny markdown subset: paragraphs, ``` fences, "- " lists, `inline code`. No HTML injection. */
function inline(text: string): ReactNode[] {
  return text.split(/(`[^`]+`)/g).map((part, i) =>
    part.startsWith('`') && part.endsWith('`') && part.length > 2
      ? <code key={i} className="rounded-sm bg-surface-3 px-1 py-0.5 font-mono text-xs">{part.slice(1, -1)}</code>
      : <span key={i}>{part}</span>,
  )
}

export function Markdown({ text }: { text: string }) {
  const blocks: ReactNode[] = []
  const lines = text.split('\n')
  let i = 0
  let key = 0
  while (i < lines.length) {
    const line = lines[i]
    if (line.startsWith('```')) {
      const code: string[] = []
      i++
      while (i < lines.length && !lines[i].startsWith('```')) code.push(lines[i++])
      i++
      blocks.push(
        <pre key={key++} className="my-3 overflow-x-auto rounded-md border border-border bg-bg p-3 font-mono text-xs leading-relaxed text-text">{code.join('\n')}</pre>,
      )
    } else if (line.startsWith('- ')) {
      const items: string[] = []
      while (i < lines.length && lines[i].startsWith('- ')) items.push(lines[i++].slice(2))
      blocks.push(
        <ul key={key++} className="my-2 list-disc space-y-1 pl-5">{items.map((it, n) => <li key={n}>{inline(it)}</li>)}</ul>,
      )
    } else if (line.trim() === '') {
      i++
    } else {
      const para: string[] = []
      while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('```') && !lines[i].startsWith('- ')) para.push(lines[i++])
      blocks.push(<p key={key++} className="my-2 first:mt-0 last:mb-0">{inline(para.join(' '))}</p>)
    }
  }
  return <>{blocks}</>
}
