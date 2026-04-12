import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export type FormActionsProps = {
  submitLabel: string
  submittingLabel: string
  isSubmitting?: boolean
  secondary?: ReactNode
  className?: string
  variant?: 'card' | 'modal'
}

export function FormActions({
  submitLabel,
  submittingLabel,
  isSubmitting,
  secondary,
  className,
  variant = 'card',
}: FormActionsProps) {
  if (variant === 'modal') {
    return (
      <div
        className={cn(
          'flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end',
          className
        )}
      >
        {secondary ? (
          <span className='[&>button]:w-full sm:[&>button]:w-auto'>
            {secondary}
          </span>
        ) : null}
        <Button
          type='submit'
          className='w-full sm:w-auto'
          disabled={isSubmitting}
        >
          {isSubmitting ? submittingLabel : submitLabel}
        </Button>
      </div>
    )
  }

  return (
    <div className={cn('w-full', className)}>
      <Button type='submit' className='w-full' disabled={isSubmitting}>
        {isSubmitting ? submittingLabel : submitLabel}
      </Button>
    </div>
  )
}
