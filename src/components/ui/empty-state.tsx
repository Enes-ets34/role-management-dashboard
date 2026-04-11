import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type EmptyStateProps = {
  title: string
  description?: string
  icon?: ReactNode
  action?: ReactNode
  className?: string
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      role='status'
      aria-live='polite'
      aria-atomic='true'
      className={cn(
        'bg-muted/30 flex flex-col items-center justify-center rounded-xl border border-dashed border-border px-6 py-12 text-center',
        className
      )}
    >
      {icon ? (
        <div className='mb-4 text-muted-foreground' aria-hidden>
          {icon}
        </div>
      ) : null}
      <p className='text-base font-medium text-foreground'>{title}</p>
      {description ? (
        <p className='mt-2 max-w-sm text-sm text-muted-foreground'>
          {description}
        </p>
      ) : null}
      {action ? <div className='mt-6'>{action}</div> : null}
    </div>
  )
}
