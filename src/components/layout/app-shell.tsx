import { useMemo, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { Menu } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import { selectCurrentNavRole } from '@/features/session/session.selectors'
import { getNavItemsForRole } from './navigation'
import { MobileNavDrawer, Sidebar } from './sidebar'
import { SkipLink } from './skip-link'

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const currentNavRole = useAppSelector(selectCurrentNavRole)
  const navItems = useMemo(
    () => getNavItemsForRole(currentNavRole),
    [currentNavRole]
  )

  return (
    <div className='relative flex min-h-svh bg-background text-foreground'>
      <SkipLink />
      <Sidebar items={navItems} currentRole={currentNavRole} />
      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
        currentRole={currentNavRole}
      />
      <div className='flex min-w-0 flex-1 flex-col md:pl-60'>
        <header
          className='bg-background/95 supports-[backdrop-filter]:bg-background/80 sticky top-0 z-20 flex h-14 shrink-0 items-center gap-3 border-b border-border px-4 backdrop-blur md:hidden'
          aria-label='Mobil üst çubuk'
        >
          <button
            type='button'
            className='inline-flex h-10 w-10 items-center justify-center rounded-xl border border-input bg-background text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
            aria-label='Menüyü aç'
            aria-expanded={mobileOpen}
            aria-controls='mobile-navigation-dialog'
            onClick={() => setMobileOpen(true)}
          >
            <Menu className='h-5 w-5 shrink-0' aria-hidden />
          </button>
          <span className='truncate text-sm font-semibold text-foreground'>
            Kurum Paneli
          </span>
        </header>
        <main
          id='main-content'
          role='main'
          className='flex-1 overflow-auto p-6 lg:p-8'
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
