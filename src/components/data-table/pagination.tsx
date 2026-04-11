import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

export type DataTablePaginationProps = {
  page: number
  pageSize: number
  totalItems: number
  onPageChange: (page: number) => void
  className?: string
}

export function DataTablePagination({
  page,
  pageSize,
  totalItems,
  onPageChange,
  className,
}: DataTablePaginationProps) {
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize))
  const safePage = Math.max(1, Math.min(page, totalPages))
  const start = totalItems === 0 ? 0 : (safePage - 1) * pageSize + 1
  const end = Math.min(safePage * pageSize, totalItems)

  return (
    <nav
      aria-label='Tablo sayfalandırması'
      className={cn(
        'flex flex-col gap-3 border-t border-border px-4 py-3 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between',
        className
      )}
    >
      <p aria-live='polite' aria-atomic='true'>
        {totalItems === 0 ? (
          'Kayıt yok'
        ) : (
          <>
            {`${start}–${end} / ${totalItems} kayıt · Sayfa başına ${pageSize}`}
            <span className='sr-only'>{` Sayfa ${safePage} / ${totalPages}.`}</span>
          </>
        )}
      </p>
      <div className='flex items-center gap-2'>
        <Button
          type='button'
          variant='secondary'
          size='sm'
          disabled={safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          aria-label='Önceki sayfa'
        >
          <ChevronLeft className='h-4 w-4' aria-hidden />
          Önceki
        </Button>
        <span className='min-w-[5rem] text-center text-foreground'>
          {safePage} / {totalPages}
        </span>
        <Button
          type='button'
          variant='secondary'
          size='sm'
          disabled={safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          aria-label='Sonraki sayfa'
        >
          Sonraki
          <ChevronRight className='h-4 w-4' aria-hidden />
        </Button>
      </div>
    </nav>
  )
}
