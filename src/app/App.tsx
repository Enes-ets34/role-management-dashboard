import { ActivityPage } from '@/pages/activity-page'
import { DashboardPage } from '@/pages/dashboard-page'
import { PermissionsPage } from '@/pages/permissions-page'
import { UsersPage } from '@/pages/users'
import { ProtectedRoute } from '@/routes/protected-route'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from '@/components/layout/app-shell'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path='/'
          element={
            <ProtectedRoute>
              <AppShell />
            </ProtectedRoute>
          }
        >
          <Route index element={<Navigate to='/dashboard' replace />} />
          <Route path='dashboard' element={<DashboardPage />} />
          <Route path='users' element={<UsersPage />} />
          <Route path='permissions' element={<PermissionsPage />} />
          <Route path='activity' element={<ActivityPage />} />
        </Route>
        <Route path='*' element={<Navigate to='/dashboard' replace />} />
      </Routes>
    </BrowserRouter>
  )
}
