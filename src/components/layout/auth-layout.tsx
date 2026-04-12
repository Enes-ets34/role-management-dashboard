import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

export type AuthLayoutProps = {
  children: ReactNode
  className?: string
}

export function AuthLayout({ children, className }: AuthLayoutProps) {
  return (
    <div className='bg-muted/30 flex min-h-svh flex-col lg:flex-row'>
      <div className='relative hidden min-h-svh overflow-hidden lg:flex lg:w-[42%] xl:w-[45%]'>
        <div
          className='absolute inset-0 bg-gradient-to-br from-primary via-primary to-ring'
          aria-hidden
        />
        <div
          className='from-primary/95 via-primary/20 to-accent/50 absolute inset-0 bg-gradient-to-t'
          aria-hidden
        />
        <div
          className='bg-secondary/25 absolute -right-[18%] -top-[12%] h-[65%] w-[65%] rounded-full blur-3xl'
          aria-hidden
        />
        <div
          className='bg-ring/30 absolute -bottom-[20%] -left-[12%] h-[50%] w-[50%] rounded-full blur-3xl'
          aria-hidden
        />
        <div className='relative z-10 flex flex-1 flex-col justify-end p-10 text-primary-foreground'>
          <p className='text-xs font-semibold uppercase tracking-wider opacity-90'>
            Sağlık Yönetimi
          </p>
          <p className='mt-2 text-2xl font-semibold leading-tight'>
            Kurum paneline güvenli erişim
          </p>
          <p className='mt-2 max-w-sm text-sm opacity-90'>
            Demo ortamı: oturum tarayıcı yenilenince sıfırlanır.
          </p>
        </div>
      </div>
      <div
        className={cn(
          'flex flex-1 flex-col items-center justify-center px-4 py-8 pb-[max(2rem,env(safe-area-inset-bottom))] pt-[max(2rem,env(safe-area-inset-top))] sm:px-6 sm:py-10',
          className
        )}
      >
        <div className='w-full min-w-0 max-w-md'>{children}</div>
      </div>
    </div>
  )
}
