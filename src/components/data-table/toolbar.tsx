import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import {
  DataTableFacetedFilter,
  type DataTableFacetedFilterProps,
} from './faceted-filter'

export function DataTableToolbarSecondary({
  children,
}: {
  children: ReactNode
}) {
  return (
    <div className='bg-muted/20 rounded-md border border-dashed border-border px-3 py-3 sm:px-4'>
      {children}
    </div>
  )
}

export type DataTableToolbarFacetedFilterConfig = {
  id: string
  title: string
  options: DataTableFacetedFilterProps['options']
  selectedValues: string[]
  onSelectedValuesChange: (values: string[]) => void
  counts?: DataTableFacetedFilterProps['counts']
  disabled?: boolean
}

export type DataTableToolbarProps = {
  searchSlot?: ReactNode
  filterSlot?: ReactNode
  facetedFilters?: DataTableToolbarFacetedFilterConfig[]
  actionSlot?: ReactNode
  viewOptionsSlot?: ReactNode
  secondarySlot?: ReactNode
  isFiltered?: boolean
  onResetFilters?: () => void
  className?: string
}

export function DataTableToolbar({
  searchSlot,
  filterSlot,
  facetedFilters,
  actionSlot,
  viewOptionsSlot,
  secondarySlot,
  isFiltered,
  onResetFilters,
  className,
}: DataTableToolbarProps) {
  return (
    <div
      role='region'
      aria-label='Tablo araç çubuğu'
      className={cn('flex w-full flex-col gap-4 px-3 py-3 sm:px-4', className)}
    >
      <div className='flex flex-col-reverse items-start gap-y-2 sm:flex-row sm:items-center sm:justify-between sm:gap-x-4'>
        <div className='flex min-w-0 flex-1 flex-col-reverse gap-y-2 sm:flex-row sm:items-center sm:gap-x-2'>
          {searchSlot ? (
            <div className='min-w-0 flex-1 sm:max-w-[250px] lg:max-w-xs'>
              {searchSlot}
            </div>
          ) : null}
          <div className='flex w-full flex-wrap items-center gap-2 sm:w-auto'>
            {filterSlot}
            {facetedFilters?.map((f) => (
              <DataTableFacetedFilter
                key={f.id}
                title={f.title}
                options={f.options}
                selectedValues={f.selectedValues}
                onSelectedValuesChange={f.onSelectedValuesChange}
                counts={f.counts}
                disabled={f.disabled}
              />
            ))}
            {isFiltered && onResetFilters ? (
              <Button
                type='button'
                variant='ghost'
                size='sm'
                className='h-8 px-2 text-secondary lg:px-3'
                onClick={onResetFilters}
              >
                Sıfırla
                <X className='h-4 w-4' aria-hidden />
              </Button>
            ) : null}
          </div>
        </div>
        <div className='flex w-full shrink-0 flex-wrap items-center justify-end gap-2 sm:w-auto'>
          {viewOptionsSlot}
          {actionSlot ? (
            <div className='flex w-full justify-end sm:w-auto'>
              {actionSlot}
            </div>
          ) : null}
        </div>
      </div>
      {secondarySlot ? (
        <DataTableToolbarSecondary>{secondarySlot}</DataTableToolbarSecondary>
      ) : null}
    </div>
  )
}
