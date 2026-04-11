import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type FormSectionProps = {
  children: ReactNode
  className?: string
  as?: 'div' | 'fieldset'
  legend?: ReactNode
}

export function FormSection({
  children,
  className,
  as = 'div',
  legend,
}: FormSectionProps) {
  if (as === 'fieldset') {
    return (
      <fieldset className={cn('space-y-4', className)}>
        {legend ? <legend className='sr-only'>{legend}</legend> : null}
        {children}
      </fieldset>
    )
  }
  return <div className={cn('space-y-4', className)}>{children}</div>
}
