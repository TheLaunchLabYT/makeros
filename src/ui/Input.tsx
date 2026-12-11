import { forwardRef, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'
import { cn } from './cn'

const base = 'w-full rounded-md border border-border bg-surface-2 text-text placeholder:text-text-2 transition-colors duration-hover focus:border-accent focus:outline-none'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: ReactNode
}
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input({ icon, className, ...rest }, ref) {
  if (!icon) return <input ref={ref} className={cn(base, 'h-10 px-3 text-sm', className)} {...rest} />
  return (
    <div className="relative w-full">
      <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-2">{icon}</span>
      <input ref={ref} className={cn(base, 'h-10 pl-10 pr-3 text-sm', className)} {...rest} />
    </div>
  )
})

export const TextArea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(function TextArea(
  { className, rows = 3, ...rest }, ref) {
  return <textarea ref={ref} rows={rows} className={cn(base, 'px-3 py-2 text-sm resize-none', className)} {...rest} />
})
