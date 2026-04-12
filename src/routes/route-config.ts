import {
  Activity,
  LayoutDashboard,
  Shield,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { UserRole } from '@/features/users/types/user.types'
import { ROUTES } from './route-paths'

export const MAIN_APP_ROUTES = {
  DASHBOARD: ROUTES.DASHBOARD,
  USERS: ROUTES.USERS,
  PERMISSIONS: ROUTES.PERMISSIONS,
  ACTIVITY: ROUTES.ACTIVITY,
} as const

export type MainAppRoutePath =
  (typeof MAIN_APP_ROUTES)[keyof typeof MAIN_APP_ROUTES]

export type NavItem = {
  to: MainAppRoutePath
  label: string
  icon: LucideIcon
}

const NAV_ITEMS: NavItem[] = [
  {
    to: MAIN_APP_ROUTES.DASHBOARD,
    label: 'Özet',
    icon: LayoutDashboard,
  },
  {
    to: MAIN_APP_ROUTES.USERS,
    label: 'Kullanıcılar',
    icon: Users,
  },
  {
    to: MAIN_APP_ROUTES.PERMISSIONS,
    label: 'İzinler',
    icon: Shield,
  },
  {
    to: MAIN_APP_ROUTES.ACTIVITY,
    label: 'Aktivite',
    icon: Activity,
  },
]

const ROLE_NAV_PATHS: Record<UserRole, readonly MainAppRoutePath[]> = {
  Admin: [
    MAIN_APP_ROUTES.DASHBOARD,
    MAIN_APP_ROUTES.USERS,
    MAIN_APP_ROUTES.PERMISSIONS,
    MAIN_APP_ROUTES.ACTIVITY,
  ],
  Doctor: [
    MAIN_APP_ROUTES.DASHBOARD,
    MAIN_APP_ROUTES.USERS,
    MAIN_APP_ROUTES.ACTIVITY,
  ],
  Patient: [MAIN_APP_ROUTES.DASHBOARD, MAIN_APP_ROUTES.ACTIVITY],
}

export function getNavItemsForRole(role: UserRole): NavItem[] {
  const allowed = new Set(ROLE_NAV_PATHS[role])
  return NAV_ITEMS.filter((item) => allowed.has(item.to))
}

export function roleMayAccessMainRoute(
  role: UserRole,
  path: MainAppRoutePath
): boolean {
  return (ROLE_NAV_PATHS[role] as readonly MainAppRoutePath[]).includes(path)
}
