import { useEffect, useMemo, useState } from 'react'
import { useAppDispatch, useAppSelector } from '@/app/hooks'
import { useDebounce } from '@/hooks/use-debounce'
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
import { DataTablePagination } from '@/components/data-table'
import {
  selectUserDirectorySummary,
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
import type {
  ListUsersParams,
  NewUserInput,
  UserRole,
} from '../types/user.types'
import type { RoleFilterValue } from './role-filter'
import { UserFormModal } from './user-form-modal'
import { UsersTable } from './users-table'
import { UsersToolbar } from './users-toolbar'

const PAGE_SIZE = 5
const SEARCH_DEBOUNCE_MS = 300

export function UsersManagementView() {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectUsersListItems)
  const listTotal = useAppSelector(selectUsersListTotal)
  const summary = useAppSelector(selectUserDirectorySummary)
  const fetchLoading = useAppSelector(selectUsersFetchLoading)
  const mutationBusy = useAppSelector(selectUsersMutationLoading)
  const error = useAppSelector(selectUsersError)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [roleFilter, setRoleFilter] = useState<RoleFilterValue>('all')
  const [page, setPage] = useState(1)
  const [modalOpen, setModalOpen] = useState(false)

  const listParams: ListUsersParams = useMemo(
    () => ({
      page,
      pageSize: PAGE_SIZE,
      search: debouncedSearch,
      role: roleFilter,
    }),
    [page, debouncedSearch, roleFilter]
  )

  useEffect(() => {
    const req = dispatch(fetchUsers(listParams))
    void req
      .unwrap()
      .then((res) => {
        if (res.list.page !== listParams.page) setPage(res.list.page)
      })
      .catch(() => {})
  }, [dispatch, listParams])

  const toolbarDisabled = fetchLoading || mutationBusy

  const openUserModal = () => {
    dispatch(clearUsersError())
    setModalOpen(true)
  }

  const handleSearchChange = (v: string) => {
    setSearch(v)
  }

  useEffect(() => {
    const id = window.setTimeout(() => setPage(1), 0)
    return () => window.clearTimeout(id)
  }, [debouncedSearch])

  const handleRoleFilterChange = (v: RoleFilterValue) => {
    setRoleFilter(v)
    setPage(1)
  }

  const refetchList = () => {
    void dispatch(fetchUsers(listParams))
  }

  const systemEmpty =
    !fetchLoading && summary !== null && summary.totalUsers === 0

  const filterEmpty =
    !fetchLoading &&
    listTotal === 0 &&
    (debouncedSearch.trim() !== '' || roleFilter !== 'all')

  const showTable = !fetchLoading && listTotal > 0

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

      <Card>
        <CardHeader>
          <CardTitle>Kullanıcılar</CardTitle>
          <CardDescription>
            Sunucu tarzı sayfalama ve filtre (mock API). Yeni alanlar: e-posta,
            hesap durumu, son giriş.
          </CardDescription>
        </CardHeader>
        <CardContent className='p-0'>
          <UsersToolbar
            search={search}
            onSearchChange={handleSearchChange}
            roleFilter={roleFilter}
            onRoleFilterChange={handleRoleFilterChange}
            onAddClick={openUserModal}
            disabled={toolbarDisabled}
          />

          {fetchLoading && users.length === 0 ? (
            <LoadingState label='Kullanıcılar yükleniyor…' />
          ) : systemEmpty ? (
            <EmptyState
              title='Henüz kullanıcı yok'
              description='Yeni kullanıcı ekleyerek başlayın.'
              action={
                <Button type='button' onClick={openUserModal}>
                  Kullanıcı ekle
                </Button>
              }
            />
          ) : filterEmpty ? (
            <EmptyState
              title='Sonuç bulunamadı'
              description='Arama veya filtre kriterlerinizi değiştirmeyi deneyin.'
            />
          ) : showTable ? (
            <>
              <UsersTable
                users={users}
                mutationBusy={mutationBusy}
                onRoleChange={async (id, role: UserRole) => {
                  await dispatch(updateUserRole({ id, role })).unwrap()
                  refetchList()
                }}
                onDelete={async (id) => {
                  await dispatch(deleteUser(id)).unwrap()
                  refetchList()
                }}
              />
              <DataTablePagination
                page={page}
                pageSize={PAGE_SIZE}
                totalItems={listTotal}
                onPageChange={setPage}
              />
            </>
          ) : null}
        </CardContent>
      </Card>

      <UserFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={async (data: NewUserInput) => {
          await dispatch(addUser(data)).unwrap()
          refetchList()
        }}
      />
    </div>
  )
}
