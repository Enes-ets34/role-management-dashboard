import type { ReactNode } from 'react'
import { useAppSelector } from '@/app/hooks'
import { ROUTES } from '@/routes/route-paths'
import { Navigate } from 'react-router-dom'
import { selectIsAuthenticated } from '@/features/session/session.selectors'

export function GuestRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)

  if (isAuthenticated) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return <>{children}</>
}
