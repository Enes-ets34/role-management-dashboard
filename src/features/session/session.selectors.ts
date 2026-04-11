import type { RootState } from '@/app/store'
import { USER_ROLE, type UserRole } from '@/features/users/types/user.types'

export const selectIsAuthenticated = (state: RootState) =>
  state.session.isAuthenticated

export const selectCurrentUser = (state: RootState) => state.session.currentUser

export const selectNavMenuRole = (state: RootState): UserRole =>
  state.session.currentUser?.role ?? USER_ROLE.Admin
