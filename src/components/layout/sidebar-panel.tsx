import { useAppDispatch } from '@/app/hooks'
import { ROUTES, type NavItem } from '@/routes'
import { LogOut } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { toast } from '@/lib/toast'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { logout } from '@/features/session/session.slice'
import { userRoleBadgeVariant } from '@/features/users/lib/user-badge-variants'
import { userRoleLabel } from '@/features/users/lib/user-role-label'
import type { User } from '@/features/users/types/user.types'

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
    toast.success('Çıkış yapıldı')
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
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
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
          <Badge variant={userRoleBadgeVariant(user.role)}>
            {userRoleLabel(user.role)}
          </Badge>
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
