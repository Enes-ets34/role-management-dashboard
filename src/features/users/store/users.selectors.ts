import type { RootState } from '@/app/store'
import { createSelector } from '@reduxjs/toolkit'

export const selectUsersState = (state: RootState) => state.users

export const selectUsersList = createSelector(selectUsersState, (s) => s.list)

export const selectUsersListItems = createSelector(
  selectUsersList,
  (list) => list.items
)

export const selectUsersListTotal = createSelector(
  selectUsersList,
  (list) => list.total
)

export const selectUsersListPage = createSelector(
  selectUsersList,
  (list) => list.page
)

export const selectUsersListPageSize = createSelector(
  selectUsersList,
  (list) => list.pageSize
)

export const selectUsers = selectUsersListItems

export const selectUserDirectorySummary = createSelector(
  selectUsersState,
  (s) => s.summary
)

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
