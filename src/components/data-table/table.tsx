import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type DataTableProps = {
  children: ReactNode
  className?: string
  mobileScrollHint?: boolean
  'aria-label'?: string
}

export function DataTable({
  children,
  className,
  mobileScrollHint = true,
  'aria-label': ariaLabel = 'Veri tablosu',
}: DataTableProps) {
  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-md border border-border bg-card text-card-foreground shadow-sm',
        className
      )}
    >
      {mobileScrollHint ? (
        <p
          className='bg-muted/30 flex items-center justify-center gap-1.5 border-b border-border px-3 py-2 text-center text-[11px] leading-snug text-muted-foreground sm:hidden'
          role='note'
        >
          <span aria-hidden className='inline-block translate-y-px'>
            ←→
          </span>
          <span>Tüm sütunlar için yatay kaydırın</span>
        </p>
      ) : null}
      <div
        className={cn(
          'max-w-full overflow-x-auto overscroll-x-contain scroll-smooth [-webkit-overflow-scrolling:touch]'
        )}
      >
        <table
          className='w-full min-w-[20rem] caption-bottom border-collapse text-left text-sm sm:min-w-[28rem] md:min-w-[40rem] lg:min-w-[52rem] min-[1100px]:min-w-[960px]'
          aria-label={ariaLabel}
        >
          {children}
        </table>
      </div>
    </div>
  )
}

export type DataTableHeadProps = { children: ReactNode }

export function DataTableHead({ children }: DataTableHeadProps) {
  return (
    <thead className='bg-muted/40 border-b border-border'>
      <tr className='border-b border-border transition-colors hover:bg-transparent'>
        {children}
      </tr>
    </thead>
  )
}

export type DataTableHeaderCellProps = {
  children: ReactNode
  className?: string
}

export function DataTableHeaderCell({
  children,
  className,
}: DataTableHeaderCellProps) {
  return (
    <th
      scope='col'
      className={cn(
        'h-10 px-3 text-left align-middle text-xs font-medium text-muted-foreground sm:px-4 sm:text-sm',
        className
      )}
    >
      {children}
    </th>
  )
}

export type DataTableBodyProps = { children: ReactNode }

export function DataTableBody({ children }: DataTableBodyProps) {
  return <tbody className='[&_tr:last-child]:border-0'>{children}</tbody>
}

export type DataTableRowProps = {
  children: ReactNode
  className?: string
  selected?: boolean
}

export function DataTableRow({
  children,
  className,
  selected,
}: DataTableRowProps) {
  return (
    <tr
      data-state={selected ? 'selected' : undefined}
      className={cn(
        'hover:bg-muted/50 border-b border-border transition-colors data-[state=selected]:bg-muted',
        className
      )}
    >
      {children}
    </tr>
  )
}

export type DataTableCellProps = {
  children: ReactNode
  className?: string
}

export function DataTableCell({ children, className }: DataTableCellProps) {
  return (
    <td className={cn('p-3 align-middle text-foreground sm:p-4', className)}>
      {children}
    </td>
  )
}
