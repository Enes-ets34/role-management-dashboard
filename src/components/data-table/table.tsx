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
        'relative overflow-hidden rounded-lg border border-border bg-card text-card-foreground shadow-sm',
        className
      )}
    >
      {mobileScrollHint ? (
        <p
          className='bg-muted/20 flex items-center justify-center gap-1.5 border-b border-border px-3 py-2 text-center text-[11px] leading-snug text-muted-foreground sm:hidden'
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
          className='w-full min-w-[20rem] caption-bottom border-separate border-spacing-0 text-left text-sm sm:min-w-[28rem] md:min-w-[40rem] lg:min-w-[52rem] min-[1100px]:min-w-[960px]'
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
    <thead className='bg-card'>
      <tr>{children}</tr>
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
        'border-b border-border px-4 py-3.5 text-left align-middle text-xs font-semibold text-foreground sm:text-sm',
        className
      )}
    >
      {children}
    </th>
  )
}

export type DataTableBodyProps = { children: ReactNode }

export function DataTableBody({ children }: DataTableBodyProps) {
  return (
    <tbody className='bg-card [&_tr:last-child>td]:border-b-0 [&_tr:last-child>th]:border-b-0'>
      {children}
    </tbody>
  )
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
        'hover:bg-muted/40 data-[state=selected]:bg-muted/80 group transition-colors',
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
    <td
      className={cn(
        'border-b border-border px-4 py-3.5 align-middle text-sm text-foreground',
        className
      )}
    >
      {children}
    </td>
  )
}
