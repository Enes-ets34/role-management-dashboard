import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export type DataTableBulkActionsProps = {
  selectedCount: number
  entityName: string
  onClearSelection: () => void
  children: ReactNode
  className?: string
}

export function DataTableBulkActions({
  selectedCount,
  entityName,
  onClearSelection,
  children,
  className,
}: DataTableBulkActionsProps) {
  const toolbarRef = useRef<HTMLDivElement>(null)
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => {
    if (selectedCount > 0) {
      const label = selectedCount > 1 ? `${entityName}lar` : entityName
      queueMicrotask(() => {
        setAnnouncement(
          `${selectedCount} ${label} seçildi. Toplu işlem araç çubuğu açık.`
        )
      })
      const t = window.setTimeout(() => setAnnouncement(''), 3000)
      return () => window.clearTimeout(t)
    }
  }, [selectedCount, entityName])

  const handleKeyDown = (event: KeyboardEvent) => {
    const buttons = toolbarRef.current?.querySelectorAll('button')
    if (!buttons?.length) return

    const currentIndex = Array.from(buttons).findIndex(
      (b) => b === document.activeElement
    )

    switch (event.key) {
      case 'ArrowRight': {
        event.preventDefault()
        const next = (currentIndex + 1) % buttons.length
        buttons[next]?.focus()
        break
      }
      case 'ArrowLeft': {
        event.preventDefault()
        const prev = currentIndex <= 0 ? buttons.length - 1 : currentIndex - 1
        buttons[prev]?.focus()
        break
      }
      case 'Home':
        event.preventDefault()
        buttons[0]?.focus()
        break
      case 'End':
        event.preventDefault()
        buttons[buttons.length - 1]?.focus()
        break
      case 'Escape': {
        const target = event.target as HTMLElement
        const active = document.activeElement as HTMLElement
        const inHeadlessOverlay =
          active?.closest('[data-headlessui-state]') ||
          target?.closest('[data-headlessui-state]')
        const inRadixDropdown =
          active?.closest('[data-slot="dropdown-menu-content"]') ||
          target?.closest('[data-slot="dropdown-menu-content"]') ||
          active?.closest('[data-slot="dropdown-menu-trigger"]') ||
          target?.closest('[data-slot="dropdown-menu-trigger"]')
        if (inHeadlessOverlay || inRadixDropdown) return
        event.preventDefault()
        onClearSelection()
        break
      }
      default:
        break
    }
  }

  if (selectedCount === 0) return null

  return (
    <>
      <div
        aria-live='polite'
        aria-atomic='true'
        className='sr-only'
        role='status'
      >
        {announcement}
      </div>
      <div
        ref={toolbarRef}
        role='toolbar'
        tabIndex={-1}
        aria-label={`${selectedCount} seçili ${entityName} için toplu işlemler`}
        onKeyDown={handleKeyDown}
        className={cn(
          'fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl',
          'transition-all delay-100 duration-300 ease-out',
          'focus-visible:ring-ring/50 focus-visible:outline-none focus-visible:ring-2',
          className
        )}
      >
        <div
          className={cn(
            'flex items-center gap-x-2 rounded-xl border border-border p-2 shadow-xl',
            'bg-background/95 supports-[backdrop-filter]:bg-background/60 backdrop-blur-lg'
          )}
        >
          <Button
            type='button'
            variant='outline'
            size='icon'
            className='size-6 rounded-full'
            onClick={onClearSelection}
            aria-label='Seçimi temizle'
            title='Seçimi temizle (Escape)'
          >
            <X className='h-3.5 w-3.5' aria-hidden />
          </Button>
          <div className='h-5 w-px bg-border' aria-hidden />
          <div className='flex items-center gap-x-1 text-sm'>
            <Badge variant='primary' className='min-w-8 rounded-md'>
              {selectedCount}
            </Badge>
            <span className='hidden text-muted-foreground sm:inline'>
              {entityName}
            </span>
            <span className='text-muted-foreground'> seçili</span>
          </div>
          <div className='h-5 w-px bg-border' aria-hidden />
          {children}
        </div>
      </div>
    </>
  )
}
