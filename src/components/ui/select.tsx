import type { ReactNode, RefObject } from 'react'
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from '@headlessui/react'
import { ChevronDown } from 'lucide-react'
import { cn, mergeAriaDescribedBy } from '@/lib/utils'

export type SelectOption<T extends string> = { value: T; label: string }

export type SelectProps<T extends string> = {
  id: string
  label: string
  value: T
  onChange: (value: T) => void
  options: SelectOption<T>[]
  disabled?: boolean
  error?: string
  hint?: string
  required?: boolean
  className?: string
  buttonClassName?: string
  hideLabel?: boolean
  'aria-describedby'?: string
  listboxButtonRef?: RefObject<HTMLButtonElement | null>
}

export function Select<T extends string>({
  id,
  label,
  value,
  onChange,
  options,
  disabled,
  error,
  hint,
  required,
  className,
  buttonClassName,
  hideLabel,
  'aria-describedby': ariaDescribedByProp,
  listboxButtonRef,
}: SelectProps<T>) {
  const selected = options.find((o) => o.value === value)
  const listboxId = `${id}-listbox`
  const hintId = `${id}-hint`
  const errorId = `${id}-error`
  const ariaDescribedBy = mergeAriaDescribedBy([
    ariaDescribedByProp,
    hint ? hintId : null,
    error ? errorId : null,
  ])

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      <label
        id={`${id}-label`}
        htmlFor={listboxId}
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
      <Listbox value={value} onChange={onChange} disabled={disabled}>
        <div className='relative'>
          <ListboxButton
            ref={listboxButtonRef}
            id={listboxId}
            aria-labelledby={`${id}-label`}
            aria-required={required ? true : undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={ariaDescribedBy}
            className={cn(
              'flex h-10 w-full items-center justify-between gap-2 rounded-xl border border-input bg-background px-3 text-left text-sm shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
              error && 'border-destructive',
              buttonClassName
            )}
          >
            <span className='truncate'>{selected?.label}</span>
            <ChevronDown
              className='h-4 w-4 shrink-0 text-muted-foreground'
              aria-hidden
            />
          </ListboxButton>
          <ListboxOptions
            anchor='bottom start'
            transition
            className={cn(
              'z-[100] max-h-60 w-[var(--button-width)] overflow-auto rounded-xl border border-border bg-popover p-1 shadow-lg outline-none [--anchor-gap:0.25rem]',
              'data-[closed]:opacity-0 data-[enter]:transition data-[enter]:duration-100 data-[leave]:duration-75'
            )}
          >
            {options.map((opt) => (
              <ListboxOption
                key={opt.value}
                value={opt.value}
                className='data-[selected]:bg-primary/10 cursor-pointer rounded-lg px-3 py-2 text-sm text-popover-foreground data-[focus]:bg-muted data-[selected]:text-primary'
              >
                {opt.label as ReactNode}
              </ListboxOption>
            ))}
          </ListboxOptions>
        </div>
      </Listbox>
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
