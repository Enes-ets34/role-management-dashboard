import { useAppDispatch } from '@/app/hooks'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { setCurrentNavRole } from '@/features/session/session.slice'
import { USER_ROLES, type UserRole } from '@/features/users/types/user.types'
import type { NavItem } from './navigation'

export type SidebarPanelProps = {
  items: NavItem[]
  onNavigate?: () => void
  className?: string
  currentRole: UserRole
}

export function SidebarPanel({
  items,
  onNavigate,
  className,
  currentRole,
}: SidebarPanelProps) {
  const dispatch = useAppDispatch()

  return (
    <div className={cn('flex h-full min-h-0 flex-col bg-card', className)}>
      <header className='border-b border-border px-5 py-6'>
        <p className='text-xs font-semibold uppercase tracking-wider text-muted-foreground'>
          Sağlık Yönetimi
        </p>
        <p className='mt-1 text-lg font-semibold text-primary'>Kurum Paneli</p>
      </header>
      <nav
        className='flex flex-1 flex-col gap-1 overflow-y-auto p-3'
        aria-label='Ana navigasyon'
      >
        {items.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => onNavigate?.()}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isActive
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )
            }
            end={to === '/dashboard'}
          >
            <Icon className='h-5 w-5 shrink-0' aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>
      <footer className='border-t border-border p-4'>
        <p
          className='text-xs font-medium text-muted-foreground'
          id='nav-role-hint'
        >
          Menü rolü (mock)
        </p>
        <div
          className='mt-2 flex flex-wrap gap-1.5'
          role='group'
          aria-label='Gezinme rolünü seç'
          aria-describedby='nav-role-hint'
        >
          {USER_ROLES.map((role) => (
            <button
              key={role}
              type='button'
              onClick={() => dispatch(setCurrentNavRole(role))}
              aria-pressed={role === currentRole}
              className={cn(
                'rounded-lg border px-2 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                role === currentRole
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'border-border text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              {role}
            </button>
          ))}
        </div>
      </footer>
    </div>
  )
}
