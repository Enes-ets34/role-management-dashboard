import type { ChangeEvent } from 'react'
import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

export type SearchBarProps = {
  id?: string
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
  inputClassName?: string
  disabled?: boolean
}

export function SearchBar({
  id = 'user-search',
  value,
  onChange,
  placeholder = 'İsme göre ara…',
  className,
  inputClassName,
  disabled,
}: SearchBarProps) {
  const handle = (e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)

  return (
    <div className={cn('relative', className)} role='search'>
      <label htmlFor={id} className='sr-only'>
        Kullanıcı ara
      </label>
      <Search
        className='pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground'
        aria-hidden
      />
      <input
        id={id}
        type='search'
        value={value}
        onChange={handle}
        placeholder={placeholder}
        autoComplete='off'
        disabled={disabled}
        className={cn(
          'h-10 w-full rounded-xl border border-input bg-background py-2 pl-10 pr-3 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50',
          inputClassName
        )}
      />
    </div>
  )
}
