import { useId, type ReactNode, type RefObject } from 'react'
import {
  Description,
  Dialog as HeadlessDialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from '@headlessui/react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from './button'

export type DialogProps = {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  className?: string
  initialFocus?: RefObject<HTMLElement | null>
  role?: 'dialog' | 'alertdialog'
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  children,
  className,
  initialFocus,
  role = 'dialog',
}: DialogProps) {
  const titleId = useId()
  const descriptionId = useId()

  return (
    <HeadlessDialog
      open={open}
      onClose={onClose}
      initialFocus={initialFocus}
      role={role}
      className='relative z-50'
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
    >
      <DialogBackdrop
        transition
        className='bg-foreground/20 fixed inset-0 backdrop-blur-sm data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150'
      />
      <div className='fixed inset-0 flex items-center justify-center p-4'>
        <DialogPanel
          transition
          className={cn(
            'flex max-h-[min(90dvh,calc(100vh-2rem))] w-full max-w-lg flex-col overflow-hidden rounded-xl border border-border bg-card p-6 shadow-lg data-[closed]:scale-95 data-[closed]:opacity-0 data-[enter]:duration-200 data-[leave]:duration-150',
            className
          )}
        >
          <div className='flex shrink-0 items-start justify-between gap-4 px-1 md:px-2'>
            <div className='min-w-0 space-y-1'>
              <DialogTitle
                id={titleId}
                className='text-lg font-semibold text-foreground'
              >
                {title}
              </DialogTitle>
              {description ? (
                <Description
                  id={descriptionId}
                  className='text-sm text-muted-foreground'
                >
                  {description}
                </Description>
              ) : null}
            </div>
            <Button
              type='button'
              variant='ghost'
              size='sm'
              className='shrink-0 rounded-lg p-2'
              onClick={onClose}
              aria-label='Pencereyi kapat'
            >
              <X className='h-4 w-4' aria-hidden />
            </Button>
          </div>
          <div
            className={cn(
              'min-h-0 flex-1 overflow-y-auto overscroll-y-contain px-1 md:px-2',
              description ? 'mt-4' : 'mt-2'
            )}
          >
            {children}
          </div>
        </DialogPanel>
      </div>
    </HeadlessDialog>
  )
}
