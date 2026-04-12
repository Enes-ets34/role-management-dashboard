import { Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { SlidersHorizontal } from 'lucide-react'
import { cn } from '@/lib/utils'

export type DataTableViewColumnOption = {
  id: string
  label: string
  visible: boolean
  onToggle: (visible: boolean) => void
}

export type DataTableViewOptionsProps = {
  columns: DataTableViewColumnOption[]
  className?: string
}

export function DataTableViewOptions({
  columns,
  className,
}: DataTableViewOptionsProps) {
  if (columns.length === 0) return null

  return (
    <Menu>
      <MenuButton
        type='button'
        className={cn(
          'ms-auto hidden h-8 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm font-medium text-foreground shadow-sm',
          'hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 lg:inline-flex',
          className
        )}
      >
        <SlidersHorizontal className='h-4 w-4' aria-hidden />
        Görünüm
      </MenuButton>
      <MenuItems
        transition
        anchor='bottom end'
        modal={false}
        className={cn(
          'z-[70] w-[180px] rounded-md border border-border bg-card py-1 shadow-md outline-none',
          'transition duration-100 data-[closed]:scale-95 data-[closed]:opacity-0'
        )}
      >
        <div className='px-2 py-1.5 text-xs font-semibold text-muted-foreground'>
          Sütunlar
        </div>
        <div className='h-px bg-border' aria-hidden />
        {columns.map((col) => (
          <MenuItem key={col.id}>
            {({ focus, close }) => (
              <button
                type='button'
                role='menuitemcheckbox'
                aria-checked={col.visible}
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 text-left text-sm capitalize',
                  focus && 'bg-muted'
                )}
                onClick={() => {
                  col.onToggle(!col.visible)
                  close()
                }}
              >
                <span
                  className={cn(
                    'flex h-4 w-4 shrink-0 items-center justify-center rounded border border-primary text-xs',
                    col.visible
                      ? 'bg-primary text-primary-foreground'
                      : 'border-muted-foreground/40'
                  )}
                  aria-hidden
                >
                  {col.visible ? '✓' : ''}
                </span>
                {col.label}
              </button>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    </Menu>
  )
}
