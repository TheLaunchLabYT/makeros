import { cn } from './cn'

export interface AvatarProps { name: string; size?: number; src?: string; className?: string }

export function Avatar({ name, size = 32, src, className }: AvatarProps) {
  const initials = name.split(/\s+/).map((p) => p[0]).slice(0, 2).join('').toUpperCase()
  return (
    <span
      aria-hidden
      style={{ width: size, height: size, fontSize: Math.round(size * 0.4) }}
      className={cn('inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-3 font-medium text-text', className)}
    >
      {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : initials}
    </span>
  )
}
