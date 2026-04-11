import { useAppDispatch } from '@/app/hooks'
import { ROUTES, type NavItem } from '@/routes'
import { LogOut } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { logout } from '@/features/session/session.slice'
import {
  USER_ROLE,
  type User,
  type UserRole,
} from '@/features/users/types/user.types'

const ROLE_BADGE_VARIANT = {
  [USER_ROLE.Admin]: 'primary',
  [USER_ROLE.Doctor]: 'secondary',
  [USER_ROLE.Patient]: 'outline',
} as const satisfies Record<UserRole, 'primary' | 'secondary' | 'outline'>

function roleBadgeVariant(
  role: User['role']
): (typeof ROLE_BADGE_VARIANT)[UserRole] {
  return ROLE_BADGE_VARIANT[role]
}

export type SidebarPanelProps = {
  items: NavItem[]
  user: User
  onNavigate?: () => void
  className?: string
}

export function SidebarPanel({
  items,
  user,
  onNavigate,
  className,
}: SidebarPanelProps) {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    onNavigate?.()
    void navigate(ROUTES.LOGIN, { replace: true })
  }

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
            end={to === ROUTES.DASHBOARD}
          >
            <Icon className='h-5 w-5 shrink-0' aria-hidden />
            {label}
          </NavLink>
        ))}
      </nav>
      <footer className='border-t border-border p-4'>
        <p
          className='truncate text-sm font-medium text-foreground'
          title={user.name}
        >
          {user.name}
        </p>
        <div className='mt-2 flex items-center gap-2'>
          <Badge variant={roleBadgeVariant(user.role)}>{user.role}</Badge>
        </div>
        <Button
          type='button'
          variant='secondary'
          size='sm'
          className='mt-3 w-full justify-center gap-2'
          onClick={handleLogout}
        >
          <LogOut className='h-4 w-4 shrink-0' aria-hidden />
          Çıkış yap
        </Button>
      </footer>
    </div>
  )
}
