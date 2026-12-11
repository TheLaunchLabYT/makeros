import { File, FileCode, FileImage, FileSpreadsheet, FileText, Folder, Presentation, Box, Archive, type LucideIcon } from 'lucide-react'
import { cn } from '@/ui'
import type { Kind } from './mock/data'

/** Per-type tint, using theme status tokens (no hardcoded hex). */
export const kindMeta: Record<Kind, { icon: LucideIcon; tone: string; label: string }> = {
  folder: { icon: Folder, tone: 'text-text-2', label: 'Folder' },
  doc: { icon: FileText, tone: 'text-info', label: 'Document' },
  sheet: { icon: FileSpreadsheet, tone: 'text-success', label: 'Spreadsheet' },
  slides: { icon: Presentation, tone: 'text-warning', label: 'Presentation' },
  pdf: { icon: File, tone: 'text-danger', label: 'PDF' },
  image: { icon: FileImage, tone: 'text-accent', label: 'Image' },
  model: { icon: Box, tone: 'text-accent', label: '3D model' },
  zip: { icon: Archive, tone: 'text-text-2', label: 'Archive' },
  code: { icon: FileCode, tone: 'text-info', label: 'Code' },
}
export function KindIcon({ kind, size = 20, className }: { kind: Kind; size?: number; className?: string }) {
  const m = kindMeta[kind]
  const I = m.icon
  return <I size={size} className={cn(m.tone, className)} aria-hidden />
}
