import type { ReactNode } from 'react'
import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import {
  DataTableToolbar,
  DataTableToolbarSecondary,
  type DataTableToolbarFacetedFilterConfig,
} from '@/components/data-table'
import { SearchBar } from './search-bar'

export type UsersToolbarProps = {
  search: string
  onSearchChange: (v: string) => void
  facetedFilters: DataTableToolbarFacetedFilterConfig[]
  onAddClick: () => void
  showAddUserButton?: boolean
  disabled?: boolean
  secondarySlot?: ReactNode
  isFiltered?: boolean
  onResetFilters?: () => void
}

export function UsersToolbar({
  search,
  onSearchChange,
  facetedFilters,
  onAddClick,
  showAddUserButton = true,
  disabled,
  secondarySlot,
  isFiltered,
  onResetFilters,
}: UsersToolbarProps) {
  return (
    <>
      <Card className='m-4 overflow-hidden'>
        <DataTableToolbar
          isFiltered={isFiltered}
          onResetFilters={onResetFilters}
          searchSlot={
            <SearchBar
              value={search}
              onChange={onSearchChange}
              disabled={disabled}
              inputClassName='h-8 rounded-md text-sm'
            />
          }
          facetedFilters={facetedFilters.map((f) => ({
            ...f,
            disabled: f.disabled ?? disabled,
          }))}
          actionSlot={
            showAddUserButton ? (
              <Button
                type='button'
                onClick={onAddClick}
                disabled={disabled}
                aria-label='Yeni kullanıcı ekle'
                size='sm'
                className='h-8 w-full shrink-0 sm:w-auto'
              >
                <UserPlus className='h-4 w-4 shrink-0' aria-hidden />
                <span className='ml-2 hidden sm:inline'>Yeni kullanıcı</span>
              </Button>
            ) : undefined
          }
        />
      </Card>
      {secondarySlot ? (
        <div className='m-4'>
          <DataTableToolbarSecondary>{secondarySlot}</DataTableToolbarSecondary>
        </div>
      ) : null}
    </>
  )
}
