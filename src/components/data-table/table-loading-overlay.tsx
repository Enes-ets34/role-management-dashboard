import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DataTableLoadingOverlayProps = {
  show: boolean
  label?: string
  className?: string
}

export function DataTableLoadingOverlay({
  show,
  label = 'Veriler yenileniyor',
  className,
}: DataTableLoadingOverlayProps) {
  if (!show) return null

  return (
    <div
      role='status'
      aria-live='polite'
      aria-busy='true'
      className={cn(
        'bg-background/55 pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 rounded-lg backdrop-blur-[1px]',
        className
      )}
    >
      <Loader2
        className='h-8 w-8 animate-spin text-muted-foreground'
        aria-hidden
      />
      <span className='sr-only'>{label}</span>
    </div>
  )
}
