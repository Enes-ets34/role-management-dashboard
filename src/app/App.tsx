import { useAppSelector } from '@/app/hooks'
import { ActivityPage } from '@/pages/activity-page'
import { DashboardPage } from '@/pages/dashboard-page'
import { LoginPage } from '@/pages/login-page'
import { PermissionsPage } from '@/pages/permissions-page'
import { RegisterPage } from '@/pages/register-page'
import { UsersPage } from '@/pages/users'
import {
  GuestRoute,
  MAIN_APP_ROUTES,
  ProtectedRoute,
  RolePathRoute,
  ROUTES,
  ROUTE_SEGMENTS,
} from '@/routes'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/app-shell'
import { selectIsAuthenticated } from '@/features/session/session.selectors'

function DefaultRedirect() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated)
  return (
    <Navigate to={isAuthenticated ? ROUTES.DASHBOARD : ROUTES.LOGIN} replace />
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path={ROUTES.LOGIN}
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />
        <Route
          path={ROUTES.REGISTER}
          element={
            <GuestRoute>
              <RegisterPage />
            </GuestRoute>
          }
        />
        <Route
          path={ROUTES.ROOT}
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to={ROUTES.DASHBOARD} replace />} />
          <Route path={ROUTE_SEGMENTS.DASHBOARD} element={<DashboardPage />} />
          <Route
            path={ROUTE_SEGMENTS.USERS}
            element={
              <RolePathRoute routePath={MAIN_APP_ROUTES.USERS}>
                <UsersPage />
              </RolePathRoute>
            }
          />
          <Route
            path={ROUTE_SEGMENTS.PERMISSIONS}
            element={
              <RolePathRoute routePath={MAIN_APP_ROUTES.PERMISSIONS}>
                <PermissionsPage />
              </RolePathRoute>
            }
          />
          <Route path={ROUTE_SEGMENTS.ACTIVITY} element={<ActivityPage />} />
        </Route>
        <Route path='*' element={<DefaultRedirect />} />
      </Routes>
    </BrowserRouter>
  )
}
