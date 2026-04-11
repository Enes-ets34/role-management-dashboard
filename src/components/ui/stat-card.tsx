import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export type StatCardProps = {
  title: string
  value: string | number
  description?: string
  icon?: ReactNode
  className?: string
}

export function StatCard({
  title,
  value,
  description,
  icon,
  className,
}: StatCardProps) {
  return (
    <Card className={cn('overflow-hidden', className)}>
      <CardHeader className='flex flex-row items-start justify-between space-y-0 pb-2'>
        <CardTitle className='text-sm font-medium text-muted-foreground'>
          {title}
        </CardTitle>
        {icon ? (
          <div className='text-muted-foreground' aria-hidden>
            {icon}
          </div>
        ) : null}
      </CardHeader>
      <CardContent>
        <p className='text-2xl font-semibold tracking-tight text-foreground'>
          {value}
        </p>
        {description ? (
          <CardDescription className='mt-1.5'>{description}</CardDescription>
        ) : null}
      </CardContent>
    </Card>
  )
}
