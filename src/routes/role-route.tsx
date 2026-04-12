import type { ReactNode } from 'react'
import { useAppSelector } from '@/app/hooks'
import { ROUTES } from '@/routes/route-paths'
import { Navigate } from 'react-router-dom'
import { selectCurrentUser } from '@/features/session/session.selectors'
import { USER_ROLE } from '@/features/users/types/user.types'
import { roleMayAccessMainRoute, type MainAppRoutePath } from './route-config'

export type RolePathRouteProps = {
  routePath: MainAppRoutePath
  children: ReactNode
}

export function RolePathRoute({ routePath, children }: RolePathRouteProps) {
  const user = useAppSelector(selectCurrentUser)
  const role = user?.role ?? USER_ROLE.Admin

  if (!roleMayAccessMainRoute(role, routePath)) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return <>{children}</>
}
