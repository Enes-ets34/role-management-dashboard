import { useMemo, useState } from 'react'
import { useAppSelector } from '@/app/hooks'
import { getNavItemsForRole } from '@/routes'
import { Menu } from 'lucide-react'
import { Outlet } from 'react-router-dom'
import {
  selectCurrentUser,
  selectNavMenuRole,
} from '@/features/session/session.selectors'
import { MobileNavDrawer, Sidebar } from './sidebar'
import { SkipLink } from './skip-link'

export function AppShell() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const currentUser = useAppSelector(selectCurrentUser)
  const navRole = useAppSelector(selectNavMenuRole)
  const navItems = useMemo(() => getNavItemsForRole(navRole), [navRole])

  if (!currentUser) {
    return null
  }

  return (
    <div className='relative flex min-h-svh bg-background text-foreground'>
      <SkipLink />
      <Sidebar items={navItems} user={currentUser} />
      <MobileNavDrawer
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        items={navItems}
        user={currentUser}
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
          className='flex-1 overflow-y-auto overflow-x-hidden p-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:p-6 lg:p-8'
          tabIndex={-1}
        >
          <Outlet />
        </main>
      </div>
    </div>
  )
}
