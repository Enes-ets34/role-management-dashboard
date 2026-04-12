import { useEffect, useId, useRef } from 'react'
import { cn } from '@/lib/utils'
import { DataTableCell, DataTableHeaderCell } from './table'

type TableCheckboxProps = {
  checked: boolean
  indeterminate?: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  id: string
  'aria-label': string
}

function TableCheckbox({
  checked,
  indeterminate,
  onCheckedChange,
  disabled,
  id,
  'aria-label': ariaLabel,
}: TableCheckboxProps) {
  const ref = useRef<HTMLInputElement>(null)

  useEffect(() => {
    const el = ref.current
    if (el) el.indeterminate = Boolean(indeterminate)
  }, [indeterminate])

  return (
    <input
      ref={ref}
      id={id}
      type='checkbox'
      checked={checked}
      disabled={disabled}
      aria-label={ariaLabel}
      onChange={(e) => onCheckedChange(e.target.checked)}
      className={cn(
        'h-4 w-4 shrink-0 cursor-pointer rounded border border-input text-primary',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
        'disabled:cursor-not-allowed disabled:opacity-50'
      )}
    />
  )
}

export type DataTableSelectHeaderCellProps = {
  checked: boolean
  indeterminate?: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  checkboxId: string
  'aria-label'?: string
}

export function DataTableSelectHeaderCell({
  checked,
  indeterminate,
  onCheckedChange,
  disabled,
  checkboxId,
  'aria-label': ariaLabel = 'Bu sayfadaki tüm satırları seç',
}: DataTableSelectHeaderCellProps) {
  return (
    <DataTableHeaderCell className='w-12 min-w-12 max-w-12 px-2 text-center sm:w-12 sm:px-2'>
      <div className='flex items-center justify-center'>
        <TableCheckbox
          id={checkboxId}
          checked={checked}
          indeterminate={indeterminate}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          aria-label={ariaLabel}
        />
      </div>
    </DataTableHeaderCell>
  )
}

export type DataTableSelectRowCellProps = {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  rowId: string
  'aria-label': string
}

export function DataTableSelectRowCell({
  checked,
  onCheckedChange,
  disabled,
  rowId,
  'aria-label': ariaLabel,
}: DataTableSelectRowCellProps) {
  const base = useId()
  const checkboxId = `${base}-row-${rowId}`

  return (
    <DataTableCell className='w-12 min-w-12 max-w-12 px-2 sm:w-12 sm:px-2'>
      <div className='flex items-center justify-center'>
        <TableCheckbox
          id={checkboxId}
          checked={checked}
          onCheckedChange={onCheckedChange}
          disabled={disabled}
          aria-label={ariaLabel}
        />
      </div>
    </DataTableCell>
  )
}
