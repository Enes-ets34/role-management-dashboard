import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type DataTableProps = {
  children: ReactNode
  className?: string
  'aria-label'?: string
}

export function DataTable({
  children,
  className,
  'aria-label': ariaLabel = 'Veri tablosu',
}: DataTableProps) {
  return (
    <div className={cn('overflow-x-auto rounded-b-xl', className)}>
      <table
        className='w-full min-w-[640px] border-collapse text-left text-sm'
        aria-label={ariaLabel}
      >
        {children}
      </table>
    </div>
  )
}

export type DataTableHeadProps = { children: ReactNode }

export function DataTableHead({ children }: DataTableHeadProps) {
  return (
    <thead className='bg-muted/50 border-b border-border'>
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
        'px-4 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground',
        className
      )}
    >
      {children}
    </th>
  )
}

export type DataTableBodyProps = { children: ReactNode }

export function DataTableBody({ children }: DataTableBodyProps) {
  return <tbody className='divide-y divide-border bg-card'>{children}</tbody>
}

export type DataTableRowProps = {
  children: ReactNode
  className?: string
}

export function DataTableRow({ children, className }: DataTableRowProps) {
  return (
    <tr className={cn('hover:bg-muted/40 transition-colors', className)}>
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
    <td className={cn('px-4 py-3 align-middle text-foreground', className)}>
      {children}
    </td>
  )
}
