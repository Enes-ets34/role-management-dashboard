import type { RootState } from '@/app/store'

export const selectCurrentNavRole = (state: RootState) =>
  state.session.currentNavRole

export const selectIsAuthenticated = (state: RootState) =>
  state.session.isAuthenticated

export const selectCurrentUser = (state: RootState) => state.session.currentUser
