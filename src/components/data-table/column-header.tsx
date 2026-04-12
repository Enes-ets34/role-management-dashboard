import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DataTableSortDir = false | 'asc' | 'desc'

export type DataTableColumnHeaderProps = {
  title: string
  sortable?: boolean
  sorted?: DataTableSortDir
  onSortChange?: (next: DataTableSortDir) => void
  className?: string
}

export function DataTableColumnHeader({
  title,
  sortable = false,
  sorted = false,
  onSortChange,
  className,
}: DataTableColumnHeaderProps) {
  if (!sortable || !onSortChange) {
    return (
      <div className={cn('flex items-center font-medium', className)}>
        {title}
      </div>
    )
  }

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <Menu>
        <MenuButton
          className={cn(
            'inline-flex h-8 items-center gap-1 rounded-md px-2 text-sm font-medium text-foreground',
            'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring data-[open]:bg-muted'
          )}
        >
          <span>{title}</span>
          {sorted === 'desc' ? (
            <ArrowDown className='h-4 w-4 text-muted-foreground' aria-hidden />
          ) : sorted === 'asc' ? (
            <ArrowUp className='h-4 w-4 text-muted-foreground' aria-hidden />
          ) : (
            <ChevronsUpDown
              className='h-4 w-4 text-muted-foreground'
              aria-hidden
            />
          )}
        </MenuButton>
        <MenuItems
          transition
          anchor='bottom start'
          modal={false}
          className={cn(
            'z-[70] min-w-[10rem] rounded-md border border-border bg-card py-1 shadow-md outline-none',
            'transition duration-100 data-[closed]:scale-95 data-[closed]:opacity-0'
          )}
        >
          <MenuItem>
            {({ focus, close }) => (
              <button
                type='button'
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-left text-sm',
                  focus && 'bg-muted'
                )}
                onClick={() => {
                  onSortChange('asc')
                  close()
                }}
              >
                <ArrowUp
                  className='h-3.5 w-3.5 text-muted-foreground'
                  aria-hidden
                />
                Artan
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus, close }) => (
              <button
                type='button'
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-left text-sm',
                  focus && 'bg-muted'
                )}
                onClick={() => {
                  onSortChange('desc')
                  close()
                }}
              >
                <ArrowDown
                  className='h-3.5 w-3.5 text-muted-foreground'
                  aria-hidden
                />
                Azalan
              </button>
            )}
          </MenuItem>
          <MenuItem>
            {({ focus, close }) => (
              <button
                type='button'
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-left text-sm text-muted-foreground',
                  focus && 'bg-muted'
                )}
                onClick={() => {
                  onSortChange(false)
                  close()
                }}
              >
                Sıralamayı kaldır
              </button>
            )}
          </MenuItem>
        </MenuItems>
      </Menu>
    </div>
  )
}
