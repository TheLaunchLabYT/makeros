import type { HTMLAttributes } from 'react'
import { cn } from './cn'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info'
}
const tones = {
  neutral: 'bg-surface-3 text-text-2',
  accent: 'bg-accent/15 text-[color-mix(in_srgb,var(--accent)_70%,#fff)]',
  success: 'bg-success/15 text-success',
  warning: 'bg-warning/15 text-warning',
  danger: 'bg-danger/15 text-[color-mix(in_srgb,var(--danger)_70%,#fff)]',
  info: 'bg-info/15 text-info',
}
export function Badge({ tone = 'neutral', className, ...rest }: BadgeProps) {
  return <span className={cn('inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium', tones[tone], className)} {...rest} />
}
