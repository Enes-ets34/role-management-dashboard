import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn, mergeAriaDescribedBy } from '@/lib/utils'

export type CheckboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'type' | 'aria-describedby'
> & {
  id: string
  label: string
  hint?: string
  error?: string
  hideLabel?: boolean
  /** Ek `aria-describedby` id’leri (ör. alan grubu ipucu); dahili hint/error id’leri ile birleştirilir. */
  'aria-describedby'?: string
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      label,
      id,
      disabled,
      hint,
      error,
      hideLabel,
      'aria-describedby': ariaDescribedByProp,
      'aria-invalid': ariaInvalidProp,
      ...props
    },
    ref
  ) => {
    const hintId = `${id}-hint`
    const errorId = `${id}-error`
    const ariaDescribedBy = mergeAriaDescribedBy([
      ariaDescribedByProp,
      hint ? hintId : null,
      error ? errorId : null,
    ])

    return (
      <div className='w-full space-y-1.5'>
        <label
          className={cn(
            'flex cursor-pointer items-start gap-2 text-sm text-foreground',
            disabled && 'cursor-not-allowed opacity-50'
          )}
        >
          <input
            ref={ref}
            id={id}
            type='checkbox'
            disabled={disabled}
            className={cn(
              'mt-0.5 h-4 w-4 shrink-0 rounded border border-input text-primary focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
              className
            )}
            {...props}
            aria-invalid={ariaInvalidProp}
            aria-describedby={ariaDescribedBy}
          />
          <span className={cn(hideLabel && 'sr-only')}>{label}</span>
        </label>
        {hint ? (
          <p id={hintId} className='text-xs text-muted-foreground'>
            {hint}
          </p>
        ) : null}
        {error ? (
          <p
            id={errorId}
            className='text-sm text-destructive'
            role='alert'
            aria-live='assertive'
          >
            {error}
          </p>
        ) : null}
      </div>
    )
  }
)
Checkbox.displayName = 'Checkbox'
