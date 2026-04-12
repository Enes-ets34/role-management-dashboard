import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react'
import { getPageNumbers } from '@/lib/pagination-utils'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Select } from '@/components/ui/select'

export type DataTablePaginationProps = {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  pageSizeOptions?: number[]
  onPageSizeChange?: (pageSize: number) => void
  className?: string
}

export function DataTablePagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  pageSizeOptions = [5, 10, 20, 30, 50],
  onPageSizeChange,
  className,
}: DataTablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const safePage = Math.max(1, Math.min(page, totalPages))
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1
  const end = Math.min(safePage * pageSize, totalItems)
  const pageNumbers = getPageNumbers(safePage, totalPages)

  const sizeSelectOptions = pageSizeOptions.map((n) => ({
    value: String(n),
    label: String(n),
  }))

  return (
    <nav
      aria-label='Tablo sayfalandırması'
      className={cn(
        'flex flex-col-reverse gap-4 overflow-x-auto border-t border-border px-2 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-6 lg:gap-8',
        className
      )}
    >
      <div className='flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
        <p
          aria-live='polite'
          aria-atomic='true'
          className='hidden text-center text-sm font-medium text-muted-foreground sm:block sm:min-w-[8rem] sm:text-left'
        >
          {totalItems === 0
            ? 'Kayıt yok'
            : `${start}–${end} / ${totalItems} kayıt`}
          <span className='sr-only'>{` Sayfa ${safePage} / ${totalPages}.`}</span>
        </p>
        <p className='whitespace-nowrap text-center text-sm font-medium tabular-nums text-muted-foreground sm:hidden'>
          {`Sayfa ${safePage} / ${totalPages}`}
        </p>
        {onPageSizeChange ? (
          <div className='flex items-center justify-center gap-2 sm:justify-end'>
            <span className='hidden text-sm text-muted-foreground sm:inline'>
              Sayfa başına
            </span>
            <div className='w-[4.5rem]'>
              <Select<string>
                id='data-table-page-size'
                label='Sayfa başına kayıt'
                value={String(pageSize)}
                onChange={(v) => onPageSizeChange(Number(v))}
                options={sizeSelectOptions}
                disabled={totalItems === 0}
                hideLabel
                buttonClassName='h-8'
              />
            </div>
          </div>
        ) : null}
      </div>

      <div className='flex flex-col items-center gap-3 sm:flex-row sm:flex-nowrap sm:gap-6'>
        <p className='hidden shrink-0 whitespace-nowrap text-sm font-medium tabular-nums text-muted-foreground lg:block'>
          {`Sayfa ${safePage} / ${totalPages}`}
        </p>
        <div className='flex min-w-0 shrink items-center gap-1 sm:gap-2'>
          <Button
            type='button'
            variant='outline'
            size='icon'
            className='hidden sm:inline-flex'
            disabled={safePage <= 1}
            onClick={() => onPageChange(1)}
            aria-label='İlk sayfa'
          >
            <ChevronsLeft className='h-4 w-4' aria-hidden />
          </Button>
          <Button
            type='button'
            variant='outline'
            size='icon'
            disabled={safePage <= 1}
            onClick={() => onPageChange(safePage - 1)}
            aria-label='Önceki sayfa'
          >
            <ChevronLeft className='h-4 w-4' aria-hidden />
          </Button>

          <div className='flex items-center gap-1'>
            {pageNumbers.map((item, index) =>
              item === 'ellipsis' ? (
                <span
                  key={`e-${index}`}
                  className='px-1 text-sm text-muted-foreground'
                  aria-hidden
                >
                  …
                </span>
              ) : (
                <Button
                  key={item}
                  type='button'
                  variant={safePage === item ? 'primary' : 'outline'}
                  className='h-8 min-w-8 px-2'
                  onClick={() => onPageChange(item)}
                  aria-label={`${item}. sayfaya git`}
                  aria-current={safePage === item ? 'page' : undefined}
                >
                  {item}
                </Button>
              )
            )}
          </div>

          <Button
            type='button'
            variant='outline'
            size='icon'
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(safePage + 1)}
            aria-label='Sonraki sayfa'
          >
            <ChevronRight className='h-4 w-4' aria-hidden />
          </Button>
          <Button
            type='button'
            variant='outline'
            size='icon'
            className='hidden sm:inline-flex'
            disabled={safePage >= totalPages}
            onClick={() => onPageChange(totalPages)}
            aria-label='Son sayfa'
          >
            <ChevronsRight className='h-4 w-4' aria-hidden />
          </Button>
        </div>
      </div>
    </nav>
  )
}
