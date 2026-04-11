import type { HTMLAttributes, ReactNode } from 'react'
import { AlertCircle, AlertTriangle, Info } from 'lucide-react'
import { cn } from '@/lib/utils'

const variants = {
  error: 'border-destructive/30 bg-destructive/10 text-destructive',
  warning: 'border-amber-200 bg-amber-50 text-amber-950',
  info: 'border-primary/30 bg-primary/10 text-primary',
} as const

const icons = {
  error: AlertCircle,
  warning: AlertTriangle,
  info: Info,
} as const

export type AlertProps = HTMLAttributes<HTMLDivElement> & {
  variant?: keyof typeof variants
  title?: string
  children: ReactNode
  onDismiss?: () => void
}

export function Alert({
  className,
  variant = 'error',
  title,
  children,
  onDismiss,
  role = 'alert',
  ...props
}: AlertProps) {
  const Icon = icons[variant]
  return (
    <div
      role={role}
      className={cn(
        'flex gap-3 rounded-xl border p-4 text-sm shadow-sm',
        variants[variant],
        className
      )}
      {...props}
    >
      <Icon className='mt-0.5 h-5 w-5 shrink-0' aria-hidden />
      <div className='min-w-0 flex-1 space-y-1'>
        {title ? <p className='font-medium leading-tight'>{title}</p> : null}
        <div className='leading-relaxed'>{children}</div>
      </div>
      {onDismiss ? (
        <button
          type='button'
          onClick={onDismiss}
          className='shrink-0 text-sm font-medium underline underline-offset-2 hover:opacity-80'
          aria-label='Uyarıyı kapat'
        >
          Kapat
        </button>
      ) : null}
    </div>
  )
}
