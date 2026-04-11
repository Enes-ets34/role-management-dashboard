import { UserPlus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { DataTableToolbar } from '@/components/data-table'
import { RoleFilter, type RoleFilterValue } from './role-filter'
import { SearchBar } from './search-bar'

export type UsersToolbarProps = {
  search: string
  onSearchChange: (v: string) => void
  roleFilter: RoleFilterValue
  onRoleFilterChange: (v: RoleFilterValue) => void
  onAddClick: () => void
  disabled?: boolean
}

export function UsersToolbar({
  search,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  onAddClick,
  disabled,
}: UsersToolbarProps) {
  return (
    <DataTableToolbar
      searchSlot={
        <SearchBar
          value={search}
          onChange={onSearchChange}
          disabled={disabled}
        />
      }
      filterSlot={
        <RoleFilter
          value={roleFilter}
          onChange={onRoleFilterChange}
          disabled={disabled}
        />
      }
      actionSlot={
        <Button
          type='button'
          onClick={onAddClick}
          disabled={disabled}
          aria-label='Yeni kullanıcı ekle'
        >
          <UserPlus className='h-4 w-4' aria-hidden />
          Yeni kullanıcı
        </Button>
      }
    />
  )
}
