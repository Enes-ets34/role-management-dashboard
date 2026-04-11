import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn, mergeAriaDescribedBy } from '@/lib/utils'

export type InputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'id' | 'aria-describedby'
> & {
  /** Etiket + `htmlFor` bağlamı için zorunlu (erişilebilirlik). */
  id: string
  label: string
  error?: string
  hint?: string
  hideLabel?: boolean
  /** Ek `aria-describedby` id’leri (ör. grup ipucu); dahili hint/error id’leri ile birleştirilir. */
  'aria-describedby'?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      label,
      error,
      id,
      hint,
      hideLabel,
      required,
      'aria-describedby': ariaDescribedByProp,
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
          htmlFor={id}
          className={cn(
            'text-sm font-medium text-foreground',
            hideLabel && 'sr-only'
          )}
        >
          {label}
          {required ? (
            <span className='text-destructive' aria-hidden='true'>
              {' '}
              *
            </span>
          ) : null}
        </label>
        <input
          ref={ref}
          id={id}
          required={required}
          className={cn(
            'flex h-10 w-full rounded-xl border border-input bg-background px-3 py-2 text-sm text-foreground shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50',
            error && 'border-destructive',
            className
          )}
          {...props}
          aria-required={required ? true : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={ariaDescribedBy}
        />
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
Input.displayName = 'Input'
