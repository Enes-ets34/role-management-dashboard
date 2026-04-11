import type { ReactNode } from 'react'
import { useAppSelector } from '@/app/hooks'
import { ROUTES } from '@/routes/route-paths'
import { Navigate, useLocation } from 'react-router-dom'
import { selectIsAuthenticated } from '@/features/session/session.selectors'

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace state={{ from: location }} />
  }

  return <>{children}</>
}
