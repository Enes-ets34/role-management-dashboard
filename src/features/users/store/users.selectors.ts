import { createSelector } from '@reduxjs/toolkit'
import type { RootState } from '../../../app/store'
import type { User, UserRole } from '../types/user'

export const selectUsersState = (state: RootState) => state.users

export const selectUsers = createSelector(selectUsersState, (s) => s.users)

export const selectUsersLoading = createSelector(
  selectUsersState,
  (s) => s.loading
)

export const selectUsersFetchLoading = createSelector(
  selectUsersLoading,
  (l) => l.fetch
)

export const selectUsersMutationLoading = createSelector(
  selectUsersLoading,
  (l) => l.mutation
)

export const selectUsersError = createSelector(selectUsersState, (s) => s.error)

export function selectUsersByRole(state: RootState, role: UserRole): User[] {
  return selectUsers(state).filter((u) => u.role === role)
}

export function selectUserByExactName(
  state: RootState,
  name: string
): User | undefined {
  const key = name.trim().toLowerCase()
  if (!key) return undefined
  return selectUsers(state).find((u) => u.name.trim().toLowerCase() === key)
}

export function selectUsersByQuery(state: RootState, query: string): User[] {
  const q = query.trim().toLowerCase()
  const all = selectUsers(state)
  if (!q) return all
  return all.filter((u) => u.name.toLowerCase().includes(q))
}
