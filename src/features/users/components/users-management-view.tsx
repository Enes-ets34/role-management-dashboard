import { useCallback, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { toast } from '@/lib/toast'
import { unwrapErrorMessage } from '@/lib/utils'
import { useDebounce } from '@/hooks/use-debounce'
import { useResetPageOnDeps } from '@/hooks/use-reset-page-on-deps'
import { useUsersListFetch } from '@/hooks/use-users-list-fetch'
import { Alert } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { EmptyState } from '@/components/ui/empty-state'
import { LoadingState } from '@/components/ui/loading-state'
import {
  DataTableBulkActions,
  DataTableLoadingOverlay,
  DataTablePagination,
  type DataTableToolbarFacetedFilterConfig,
} from '@/components/data-table'
import { USERS_LIST_VIEW_PAGINATION } from '../config/users-list-view.config'
import { HEALTHCARE_DEPARTMENT_POOL } from '../data/generate-users'
import { userRoleSelectOptions } from '../lib/user-role-label'
import {
  selectDistinctUserDepartmentsInList,
  selectUserDirectorySummary,
  selectUsersAgeBoundsInList,
  selectUsersError,
  selectUsersFetchLoading,
  selectUsersListItems,
  selectUsersListTotal,
  selectUsersMutationLoading,
} from '../store/users.selectors'
import {
  addUser,
  clearUsersError,
  deleteUser,
  fetchUsers,
  updateUserRole,
} from '../store/users.slice'
import {
  USER_ACCOUNT_STATUS,
  USER_ACCOUNT_STATUSES,
  USER_GENDERS,
  USER_ROLES,
  type ListUsersParams,
  type NewUserInput,
  type User,
  type UserAccountStatus,
  type UserGender,
  type UserRole,
} from '../types/user.types'
import {
  FULL_USERS_MANAGEMENT_CAPABILITIES,
  type UsersManagementCapabilities,
} from '../types/users-management-capabilities'
import { AppliedFiltersSummary } from './applied-filters-summary'
import { UserDetailSheet } from './user-detail-sheet'
import { UserFormModal } from './user-form-modal'
import { UsersAdvancedFilters } from './users-advanced-filters'
import { UsersTable } from './users-table'
import { UsersToolbar } from './users-toolbar'

const SEARCH_DEBOUNCE_MS = 300
const AGE_FILTER_DEBOUNCE_MS = 300
const AGE_FILTER_MAX = 120

function parseOptionalAgeInput(raw: string): number | undefined {
  const t = raw.trim()
  if (t === '') return undefined
  const n = Number(t)
  if (!Number.isFinite(n)) return undefined
  return Math.trunc(n)
}

function clampAgeFilter(n: number | undefined): number | undefined {
  if (n == null) return undefined
  return Math.max(0, Math.min(AGE_FILTER_MAX, n))
}

export type UsersManagementViewProps = {
  capabilities?: UsersManagementCapabilities
}

export function UsersManagementView({
  capabilities = FULL_USERS_MANAGEMENT_CAPABILITIES,
}: UsersManagementViewProps = {}) {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectUsersListItems)
  const listTotal = useAppSelector(selectUsersListTotal)
  const summary = useAppSelector(selectUserDirectorySummary)
  const fetchLoading = useAppSelector(selectUsersFetchLoading)
  const mutationBusy = useAppSelector(selectUsersMutationLoading)
  const error = useAppSelector(selectUsersError)
  const departmentsOnPage = useAppSelector(selectDistinctUserDepartmentsInList)
  const listAgeBounds = useAppSelector(selectUsersAgeBoundsInList)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [selectedRoles, setSelectedRoles] = useState<UserRole[]>([])
  const [selectedStatuses, setSelectedStatuses] = useState<UserAccountStatus[]>(
    []
  )
  const [selectedGenders, setSelectedGenders] = useState<UserGender[]>([])
  const [departmentFilter, setDepartmentFilter] = useState<string>('all')
  const [ageMinStr, setAgeMinStr] = useState('')
  const [ageMaxStr, setAgeMaxStr] = useState('')
  const debouncedAgeMinStr = useDebounce(ageMinStr, AGE_FILTER_DEBOUNCE_MS)
  const debouncedAgeMaxStr = useDebounce(ageMaxStr, AGE_FILTER_DEBOUNCE_MS)
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState<number>(
    USERS_LIST_VIEW_PAGINATION.defaultPageSize
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [detailUserId, setDetailUserId] = useState<string | null>(null)
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([])

  const detailUser: User | null =
    detailUserId === null
      ? null
      : (users.find((u) => u.id === detailUserId) ?? null)

  const ageMinParam = clampAgeFilter(parseOptionalAgeInput(debouncedAgeMinStr))
  const ageMaxParam = clampAgeFilter(parseOptionalAgeInput(debouncedAgeMaxStr))

  const listParams: ListUsersParams = useMemo(
    () => ({
      page,
      pageSize,
      search: debouncedSearch,
      roles: selectedRoles.length ? selectedRoles : undefined,
      statuses: selectedStatuses.length ? selectedStatuses : undefined,
      genders: selectedGenders.length ? selectedGenders : undefined,
      department: departmentFilter,
      ageMin: ageMinParam,
      ageMax: ageMaxParam,
    }),
    [
      page,
      pageSize,
      debouncedSearch,
      selectedRoles,
      selectedStatuses,
      selectedGenders,
      departmentFilter,
      ageMinParam,
      ageMaxParam,
    ]
  )

  const handlePageChange = useCallback((next: number) => {
    setDetailUserId(null)
    setSelectedUserIds([])
    setPage(next)
  }, [])

  const handlePageSizeChange = useCallback((nextSize: number) => {
    setDetailUserId(null)
    setSelectedUserIds([])
    setPageSize(nextSize)
    setPage(1)
  }, [])

  const filterResetKey = useMemo(
    () =>
      [
        debouncedSearch,
        selectedRoles.join(','),
        selectedStatuses.join(','),
        selectedGenders.join(','),
        departmentFilter,
        debouncedAgeMinStr,
        debouncedAgeMaxStr,
      ].join('|'),
    [
      debouncedSearch,
      selectedRoles,
      selectedStatuses,
      selectedGenders,
      departmentFilter,
      debouncedAgeMinStr,
      debouncedAgeMaxStr,
    ]
  )

  useResetPageOnDeps(handlePageChange, filterResetKey)

  useUsersListFetch(listParams, { onServerPage: handlePageChange })

  const toolbarDisabled = mutationBusy

  const openUserModal = () => {
    dispatch(clearUsersError())
    setModalOpen(true)
  }

  const handleSearchChange = (v: string) => {
    setSearch(v)
  }

  const refetchList = () => {
    void dispatch(fetchUsers(listParams))
  }

  const resetAllFilters = useCallback(() => {
    setSearch('')
    setSelectedRoles([])
    setSelectedStatuses([])
    setSelectedGenders([])
    setDepartmentFilter('all')
    setAgeMinStr('')
    setAgeMaxStr('')
  }, [])

  const handleBulkDeleteSelected = useCallback(async () => {
    const ids = [...selectedUserIds]
    try {
      for (const id of ids) {
        await dispatch(deleteUser(id)).unwrap()
        if (detailUserId === id) setDetailUserId(null)
      }
      setSelectedUserIds([])
      void dispatch(fetchUsers(listParams))
      toast.success(
        ids.length === 1
          ? 'Kullanıcı silindi'
          : `${ids.length} kullanıcı silindi`
      )
    } catch (e) {
      toast.error(unwrapErrorMessage(e, 'Silme işlemi tamamlanamadı'))
      dispatch(clearUsersError())
    }
  }, [selectedUserIds, dispatch, detailUserId, listParams])

  const systemEmpty =
    !fetchLoading && summary !== null && summary.totalUsers === 0

  const toolbarHasActiveFilters =
    search.trim() !== '' ||
    selectedRoles.length > 0 ||
    selectedStatuses.length > 0 ||
    selectedGenders.length > 0 ||
    departmentFilter !== 'all' ||
    ageMinStr.trim() !== '' ||
    ageMaxStr.trim() !== ''

  const filterEmpty =
    !fetchLoading &&
    listTotal === 0 &&
    (debouncedSearch.trim() !== '' ||
      selectedRoles.length > 0 ||
      selectedStatuses.length > 0 ||
      selectedGenders.length > 0 ||
      departmentFilter !== 'all' ||
      ageMinStr.trim() !== '' ||
      ageMaxStr.trim() !== '')

  const departmentSelectOptions = useMemo(() => {
    const merged = new Set<string>([...HEALTHCARE_DEPARTMENT_POOL])
    for (const d of departmentsOnPage) merged.add(d)
    if (departmentFilter !== 'all' && departmentFilter)
      merged.add(departmentFilter)
    const sorted = [...merged].sort((a, b) => a.localeCompare(b, 'tr'))
    return [
      { value: 'all', label: 'Tüm bölümler' },
      ...sorted.map((d) => ({ value: d, label: d })),
    ]
  }, [departmentsOnPage, departmentFilter])

  const hasListRows = listTotal > 0

  const showInitialListLoading =
    fetchLoading && users.length === 0 && !systemEmpty && !filterEmpty

  const userFacetedFilters =
    useMemo((): DataTableToolbarFacetedFilterConfig[] => {
      const roleCounts =
        summary != null
          ? {
              Admin: summary.adminCount,
              Doctor: summary.doctorCount,
              Patient: summary.patientCount,
            }
          : undefined
      const statusCounts =
        summary != null
          ? {
              [USER_ACCOUNT_STATUS.active]: summary.activeUsers,
              [USER_ACCOUNT_STATUS.inactive]: Math.max(
                0,
                summary.totalUsers - summary.activeUsers
              ),
            }
          : undefined

      const isRole = (v: string): v is UserRole =>
        (USER_ROLES as readonly string[]).includes(v)
      const isStatus = (v: string): v is UserAccountStatus =>
        (USER_ACCOUNT_STATUSES as readonly string[]).includes(v)
      const isGender = (v: string): v is UserGender =>
        (USER_GENDERS as readonly string[]).includes(v)

      return [
        {
          id: 'role',
          title: 'Rol',
          options: userRoleSelectOptions(USER_ROLES),
          selectedValues: selectedRoles,
          onSelectedValuesChange: (v) => setSelectedRoles(v.filter(isRole)),
          counts: roleCounts,
        },
        {
          id: 'status',
          title: 'Durum',
          options: [
            { value: USER_ACCOUNT_STATUS.active, label: 'Aktif' },
            { value: USER_ACCOUNT_STATUS.inactive, label: 'Pasif' },
          ],
          selectedValues: selectedStatuses,
          onSelectedValuesChange: (v) =>
            setSelectedStatuses(v.filter(isStatus)),
          counts: statusCounts,
        },
        {
          id: 'gender',
          title: 'Cinsiyet',
          options: [
            { value: 'Male', label: 'Erkek' },
            { value: 'Female', label: 'Kadın' },
            { value: 'Other', label: 'Diğer' },
          ],
          selectedValues: selectedGenders,
          onSelectedValuesChange: (v) => setSelectedGenders(v.filter(isGender)),
        },
      ]
    }, [summary, selectedRoles, selectedStatuses, selectedGenders])

  return (
    <div className='space-y-6'>
      {error ? (
        <Alert
          variant='error'
          title='İşlem tamamlanamadı'
          onDismiss={() => dispatch(clearUsersError())}
        >
          {error}
        </Alert>
      ) : null}

      <Card className='overflow-hidden'>
        <CardHeader className='px-4 sm:px-6'>
          <CardTitle>Kullanıcılar</CardTitle>
          <CardDescription>
            {capabilities.canCreateUser
              ? 'Mock API ile sayfalama. Üst satırda rol, durum ve cinsiyet için çoklu seçim filtreleri; altta bölüm ve yaş aralığı.'
              : 'Kayıtlı kullanıcıları arayıp filtreleyebilir, satırdan detayı açabilirsiniz. Rol değişikliği, silme ve yeni kayıt bu görünümde yoktur.'}
          </CardDescription>
        </CardHeader>
        <CardContent className='p-0'>
          <UsersToolbar
            search={search}
            onSearchChange={handleSearchChange}
            facetedFilters={userFacetedFilters}
            onAddClick={openUserModal}
            showAddUserButton={capabilities.canCreateUser}
            disabled={toolbarDisabled}
            isFiltered={toolbarHasActiveFilters}
            onResetFilters={resetAllFilters}
            secondarySlot={
              <div className='space-y-4'>
                <UsersAdvancedFilters
                  department={departmentFilter}
                  onDepartmentChange={setDepartmentFilter}
                  departmentOptions={departmentSelectOptions}
                  ageMin={ageMinStr}
                  ageMax={ageMaxStr}
                  onAgeMinChange={setAgeMinStr}
                  onAgeMaxChange={setAgeMaxStr}
                  listAgeBoundsHint={listAgeBounds}
                  disabled={toolbarDisabled}
                />
                <div className='h-px bg-border' aria-hidden />
                <AppliedFiltersSummary />
              </div>
            }
          />

          {showInitialListLoading ? (
            <LoadingState label='Kullanıcılar yükleniyor…' />
          ) : systemEmpty ? (
            <EmptyState
              title='Henüz kullanıcı yok'
              description={
                capabilities.canCreateUser
                  ? 'Yeni kullanıcı ekleyerek başlayın.'
                  : 'Listede henüz kayıt bulunmuyor.'
              }
              action={
                capabilities.canCreateUser ? (
                  <Button type='button' onClick={openUserModal}>
                    Kullanıcı ekle
                  </Button>
                ) : undefined
              }
            />
          ) : filterEmpty ? (
            <EmptyState
              title='Sonuç bulunamadı'
              description='Arama veya filtre kriterlerinizi değiştirmeyi deneyin.'
            />
          ) : hasListRows ? (
            <div className='relative min-h-[10rem] p-4'>
              <DataTableLoadingOverlay
                show={fetchLoading && (listTotal > 0 || users.length > 0)}
              />
              <UsersTable
                users={users}
                mutationBusy={mutationBusy}
                selectedRowIds={selectedUserIds}
                onSelectedRowIdsChange={setSelectedUserIds}
                onViewUser={(u) => setDetailUserId(u.id)}
                canSelectRows={capabilities.canSelectRows}
                canUpdateRoles={capabilities.canUpdateRoles}
                canDeleteRows={capabilities.canDeleteUsers}
                onRoleChange={async (id, role: UserRole) => {
                  try {
                    await dispatch(updateUserRole({ id, role })).unwrap()
                    refetchList()
                    toast.success('Rol güncellendi')
                  } catch (e) {
                    toast.error(unwrapErrorMessage(e, 'Rol güncellenemedi'))
                    dispatch(clearUsersError())
                  }
                }}
                onDelete={async (id) => {
                  try {
                    await dispatch(deleteUser(id)).unwrap()
                    if (detailUserId === id) setDetailUserId(null)
                    setSelectedUserIds((prev) => prev.filter((x) => x !== id))
                    refetchList()
                    toast.success('Kullanıcı silindi')
                  } catch (e) {
                    toast.error(unwrapErrorMessage(e, 'Kullanıcı silinemedi'))
                    dispatch(clearUsersError())
                  }
                }}
              />
              <DataTablePagination
                page={page}
                pageSize={pageSize}
                totalItems={listTotal}
                onPageChange={handlePageChange}
                pageSizeOptions={[
                  ...USERS_LIST_VIEW_PAGINATION.pageSizeOptions,
                ]}
                onPageSizeChange={handlePageSizeChange}
              />
              {capabilities.canBulkDelete && capabilities.canSelectRows ? (
                <DataTableBulkActions
                  selectedCount={selectedUserIds.length}
                  entityName='kullanıcı'
                  onClearSelection={() => setSelectedUserIds([])}
                >
                  <Button
                    variant='danger'
                    size='sm'
                    disabled={mutationBusy}
                    onClick={() => void handleBulkDeleteSelected()}
                  >
                    Seçilenleri sil
                  </Button>
                </DataTableBulkActions>
              ) : null}
            </div>
          ) : null}
        </CardContent>
      </Card>

      {capabilities.canCreateUser ? (
        <UserFormModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          onSubmit={async (data: NewUserInput) => {
            try {
              await dispatch(addUser(data)).unwrap()
              refetchList()
              toast.success('Kullanıcı eklendi')
            } catch (e) {
              toast.error(unwrapErrorMessage(e, 'Kullanıcı eklenemedi'))
              dispatch(clearUsersError())
              throw e
            }
          }}
        />
      ) : null}

      <UserDetailSheet
        user={detailUser}
        open={detailUserId !== null}
        onClose={() => setDetailUserId(null)}
        variant={capabilities.canUpdateRoles ? 'admin' : 'doctor'}
      />
    </div>
  )
}
