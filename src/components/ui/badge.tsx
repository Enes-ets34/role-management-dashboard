import type { HTMLAttributes } from 'react'
import { cn } from '@/lib/utils'

const variants = {
  default: '!border-foreground/30 bg-foreground text-primary-foreground',
  primary: '!border-primary bg-primary text-primary-foreground',
  secondary: '!border-secondary bg-secondary text-secondary-foreground',
  outline: '!border-border border bg-transparent text-foreground',

  success: '!border-emerald-700 bg-emerald-600 text-white',
  warning: '!border-amber-700 bg-amber-500 text-white',
  danger: '!border-red-950/55 bg-destructive text-white',
  neutral: '!border-slate-600 bg-slate-500 text-white',
  info: '!border-ring bg-ring text-primary-foreground',

  chip: '!border-border bg-muted text-foreground',
} as const

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: keyof typeof variants
}

export function Badge({
  className,
  variant = 'default',
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-md border border-solid px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
