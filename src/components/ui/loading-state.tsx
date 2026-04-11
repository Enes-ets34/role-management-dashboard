import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export type LoadingStateProps = {
  label?: string
  className?: string
}

export function LoadingState({
  label = 'Yükleniyor…',
  className,
}: LoadingStateProps) {
  return (
    <div
      role='status'
      aria-live='polite'
      aria-atomic='true'
      aria-busy='true'
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-12 text-muted-foreground',
        className
      )}
    >
      <Loader2 className='h-8 w-8 animate-spin' aria-hidden />
      <span className='text-sm font-medium'>{label}</span>
    </div>
  )
}
