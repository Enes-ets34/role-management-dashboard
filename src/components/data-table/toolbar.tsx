import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type DataTableToolbarProps = {
  searchSlot?: ReactNode
  filterSlot?: ReactNode
  actionSlot?: ReactNode
  className?: string
}

export function DataTableToolbar({
  searchSlot,
  filterSlot,
  actionSlot,
  className,
}: DataTableToolbarProps) {
  return (
    <div
      role='region'
      aria-label='Tablo araç çubuğu'
      className={cn(
        'flex flex-col gap-3 border-b border-border bg-card px-4 py-3 sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <div className='flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center'>
        {searchSlot ? (
          <div className='min-w-0 flex-1 sm:max-w-md'>{searchSlot}</div>
        ) : null}
        {filterSlot ? <div className='shrink-0'>{filterSlot}</div> : null}
      </div>
      {actionSlot ? <div className='shrink-0'>{actionSlot}</div> : null}
    </div>
  )
}
