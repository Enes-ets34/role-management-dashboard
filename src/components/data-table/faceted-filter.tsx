import { useId, type ComponentType } from 'react'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import { Check, CirclePlus } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

export type DataTableFacetedFilterOption = {
  label: string
  value: string
  icon?: ComponentType<{ className?: string }>
}

export type DataTableFacetedFilterProps = {
  title: string
  options: DataTableFacetedFilterOption[]
  selectedValues: string[]
  onSelectedValuesChange: (values: string[]) => void
  counts?: ReadonlyMap<string, number> | Record<string, number>
  disabled?: boolean
}

function getCount(
  counts: DataTableFacetedFilterProps['counts'],
  value: string
): number | undefined {
  if (!counts) return undefined
  if (counts instanceof Map) return counts.get(value)
  const rec = counts as Record<string, number>
  return rec[value]
}

export function DataTableFacetedFilter({
  title,
  options,
  selectedValues,
  onSelectedValuesChange,
  counts,
  disabled,
}: DataTableFacetedFilterProps) {
  const baseId = useId()
  const selected = new Set(selectedValues)

  const toggle = (value: string) => {
    const next = new Set(selected)
    if (next.has(value)) next.delete(value)
    else next.add(value)
    onSelectedValuesChange([...next])
  }

  const clear = () => onSelectedValuesChange([])

  return (
    <Popover className='relative'>
      <PopoverButton
        disabled={disabled}
        className={cn(
          'inline-flex h-8 items-center gap-2 rounded-md border border-dashed border-border bg-background px-2.5 text-sm font-medium text-foreground shadow-sm',
          'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
          'disabled:pointer-events-none disabled:opacity-50'
        )}
      >
        <CirclePlus className='h-4 w-4 shrink-0' aria-hidden />
        <span className='truncate'>{title}</span>
        {selected.size > 0 ? (
          <>
            <span
              className='mx-2 hidden h-4 w-px bg-border lg:inline'
              aria-hidden
            />
            <Badge
              variant='secondary'
              className='rounded-sm px-1 font-normal lg:hidden'
            >
              {selected.size}
            </Badge>
            <div className='hidden items-center gap-1 lg:flex'>
              {selected.size > 2 ? (
                <Badge
                  variant='secondary'
                  className='rounded-sm px-1 font-normal'
                >
                  {selected.size} seçili
                </Badge>
              ) : (
                options
                  .filter((o) => selected.has(o.value))
                  .map((o) => (
                    <Badge
                      key={o.value}
                      variant='secondary'
                      className='rounded-sm px-1 font-normal'
                    >
                      {o.label}
                    </Badge>
                  ))
              )}
            </div>
          </>
        ) : null}
      </PopoverButton>
      <PopoverPanel
        transition
        anchor='bottom start'
        modal={false}
        className={cn(
          'z-[70] mt-1 w-[220px] rounded-md border border-border bg-card p-2 shadow-lg outline-none',
          'transition duration-100 data-[closed]:scale-95 data-[closed]:opacity-0'
        )}
      >
        <div className='max-h-60 space-y-0.5 overflow-y-auto overscroll-y-contain p-1'>
          {options.map((option) => {
            const isSelected = selected.has(option.value)
            const count = getCount(counts, option.value)
            const Icon = option.icon
            const cbId = `${baseId}-${option.value}`
            return (
              <label
                key={option.value}
                htmlFor={cbId}
                className={cn(
                  'flex cursor-pointer items-center gap-2 rounded-sm px-2 py-1.5 text-sm hover:bg-muted'
                )}
              >
                <span
                  className={cn(
                    'flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border border-primary',
                    isSelected
                      ? 'bg-primary text-primary-foreground'
                      : 'border-muted-foreground/40 opacity-60'
                  )}
                >
                  {isSelected ? (
                    <Check className='h-3 w-3' strokeWidth={3} aria-hidden />
                  ) : null}
                </span>
                <input
                  id={cbId}
                  type='checkbox'
                  className='sr-only'
                  checked={isSelected}
                  onChange={() => toggle(option.value)}
                />
                {Icon ? (
                  <Icon className='h-4 w-4 shrink-0 text-muted-foreground' />
                ) : null}
                <span className='flex-1 truncate'>{option.label}</span>
                {count != null ? (
                  <span className='font-mono text-xs tabular-nums text-muted-foreground'>
                    {count}
                  </span>
                ) : null}
              </label>
            )
          })}
        </div>
        {selected.size > 0 ? (
          <div className='border-t border-border pt-2'>
            <Button
              type='button'
              variant='ghost'
              size='sm'
              className='h-8 w-full text-muted-foreground'
              onClick={clear}
            >
              Filtreyi temizle
            </Button>
          </div>
        ) : null}
      </PopoverPanel>
    </Popover>
  )
}
