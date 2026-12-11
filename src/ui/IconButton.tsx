import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { cn } from './cn'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** required: used for aria-label and title */
  label: string
  icon: ReactNode
  active?: boolean
  size?: 'sm' | 'md' | 'lg'
}
const sizes = { sm: 'h-8 w-8 [@media(any-pointer:coarse)]:h-10 [@media(any-pointer:coarse)]:w-10', md: 'h-10 w-10', lg: 'h-12 w-12' }

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, icon, active, size = 'md', className, type = 'button', ...rest }, ref) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      title={label}
      className={cn(
        'inline-flex items-center justify-center rounded-md text-text-2 shrink-0',
        'transition-colors duration-hover hover:bg-surface-2 hover:text-text disabled:opacity-50',
        active && 'bg-surface-3 text-text', sizes[size], className,
      )}
      {...rest}
    >
      {icon}
    </button>
  )
})
