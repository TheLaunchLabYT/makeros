import { useEffect, useState } from 'react'

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Reveals `lines` progressively (typing effect). When `active` is false or the user prefers
 * reduced motion, everything is shown immediately. Re-mount (key) to restart.
 */
export function useTypewriter(lines: string[], active: boolean) {
  const instant = !active || reduced()
  const [pos, setPos] = useState({ line: 0, chars: 0 })
  useEffect(() => {
    if (instant) return
    const id = window.setInterval(() => {
      setPos((p) => {
        if (p.line >= lines.length) return p
        const len = lines[p.line].length
        if (p.chars + 4 >= len) return { line: p.line + 1, chars: 0 }
        return { line: p.line, chars: p.chars + 4 }
      })
    }, 35)
    return () => window.clearInterval(id)
  }, [instant, lines])
  if (instant) return { shown: lines, done: true }
  const shown = lines.slice(0, pos.line)
  if (pos.line < lines.length) shown.push(lines[pos.line].slice(0, pos.chars))
  return { shown, done: pos.line >= lines.length }
}
