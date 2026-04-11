import {
  Activity,
  LayoutDashboard,
  Shield,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { UserRole } from '@/features/users/types/user.types'

export type NavItem = {
  to: string
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  { to: '/dashboard', label: 'Özet', icon: LayoutDashboard },
  { to: '/users', label: 'Kullanıcılar', icon: Users },
  { to: '/permissions', label: 'İzinler', icon: Shield },
  { to: '/activity', label: 'Aktivite', icon: Activity },
]

const ROLE_NAV_PATHS: Record<UserRole, readonly string[]> = {
  Admin: ['/dashboard', '/users', '/permissions', '/activity'],
  Doctor: ['/dashboard', '/users', '/activity'],
  Patient: ['/dashboard', '/activity'],
}

export function getNavItemsForRole(role: UserRole): NavItem[] {
  const allowed = new Set(ROLE_NAV_PATHS[role])
  return NAV_ITEMS.filter((item) => allowed.has(item.to))
}
