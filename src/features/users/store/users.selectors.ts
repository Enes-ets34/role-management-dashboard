import type { RootState } from '@/app/store'
import { createSelector } from '@reduxjs/toolkit'
import type { UsersListState } from './users.slice'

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

export const selectUsersListAppliedFilters = createSelector(
  selectUsersList,
  (
    list
  ): Pick<
    UsersListState,
    | 'appliedSearch'
    | 'appliedRoles'
    | 'appliedStatuses'
    | 'appliedGenders'
    | 'appliedDepartment'
    | 'appliedAgeMin'
    | 'appliedAgeMax'
  > => ({
    appliedSearch: list.appliedSearch,
    appliedRoles: list.appliedRoles,
    appliedStatuses: list.appliedStatuses,
    appliedGenders: list.appliedGenders,
    appliedDepartment: list.appliedDepartment,
    appliedAgeMin: list.appliedAgeMin,
    appliedAgeMax: list.appliedAgeMax,
  })
)

export const selectDistinctUserDepartmentsInList = createSelector(
  selectUsersListItems,
  (items) => {
    const seen = new Set<string>()
    for (const u of items) {
      const d = u.department?.trim()
      if (d) seen.add(d)
    }
    return [...seen].sort((a, b) => a.localeCompare(b, 'tr'))
  }
)

export const selectUsersAgeBoundsInList = createSelector(
  selectUsersListItems,
  (items) => {
    const ages = items
      .map((u) => u.age)
      .filter((a): a is number => typeof a === 'number' && Number.isFinite(a))
    if (ages.length === 0) {
      return {
        min: undefined as number | undefined,
        max: undefined as number | undefined,
      }
    }
    return { min: Math.min(...ages), max: Math.max(...ages) }
  }
)
