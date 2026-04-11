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
  selectUsers,
  selectUsersError,
  selectUsersFetchLoading,
  selectUsersMutationLoading,
} from '../store/users.selectors'
import {
  addUser,
  clearUsersError,
  deleteUser,
  fetchUsers,
  updateUserRole,
} from '../store/users.slice'
import type { NewUserInput, UserRole } from '../types/user'
import type { RoleFilterValue } from './role-filter'
import { UserFormModal } from './user-form-modal'
import { UsersTable } from './users-table'
import { UsersToolbar } from './users-toolbar'

const PAGE_SIZE = 5
const SEARCH_DEBOUNCE_MS = 300

export function UsersManagementView() {
  const dispatch = useAppDispatch()
  const users = useAppSelector(selectUsers)
  const fetchLoading = useAppSelector(selectUsersFetchLoading)
  const mutationBusy = useAppSelector(selectUsersMutationLoading)
  const error = useAppSelector(selectUsersError)

  const [search, setSearch] = useState('')
  const debouncedSearch = useDebounce(search, SEARCH_DEBOUNCE_MS)
  const [roleFilter, setRoleFilter] = useState<RoleFilterValue>('all')
  const [page, setPage] = useState<number>(1)
  const [modalOpen, setModalOpen] = useState(false)

  useEffect(() => {
    void dispatch(fetchUsers())
  }, [dispatch])

  const filtered = useMemo(() => {
    let list = users
    const q = debouncedSearch.trim().toLowerCase()
    if (q) {
      list = list.filter((u) => u.name.toLowerCase().includes(q))
    }
    if (roleFilter !== 'all') {
      list = list.filter((u) => u.role === roleFilter)
    }
    return list
  }, [users, debouncedSearch, roleFilter])

  const totalItems = filtered.length
  const totalPages = Math.max(1, Math.ceil(totalItems / PAGE_SIZE))
  const safePage = Math.max(1, Math.min(page, totalPages))

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE
    return filtered.slice(start, start + PAGE_SIZE)
  }, [filtered, safePage])

  const toolbarDisabled = fetchLoading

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
            Rol ve izin atamalarını yönetin; arama ve filtre ile hızlıca bulun.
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

          {fetchLoading ? (
            <LoadingState label='Kullanıcılar yükleniyor…' />
          ) : totalItems === 0 && users.length === 0 ? (
            <EmptyState
              title='Henüz kullanıcı yok'
              description='Yeni kullanıcı ekleyerek başlayın.'
              action={
                <Button type='button' onClick={openUserModal}>
                  Kullanıcı ekle
                </Button>
              }
            />
          ) : totalItems === 0 ? (
            <EmptyState
              title='Sonuç bulunamadı'
              description='Arama veya filtre kriterlerinizi değiştirmeyi deneyin.'
            />
          ) : (
            <>
              <UsersTable
                users={pageRows}
                mutationBusy={mutationBusy}
                onRoleChange={(id, role: UserRole) => {
                  void dispatch(updateUserRole({ id, role }))
                }}
                onDelete={async (id) => {
                  await dispatch(deleteUser(id)).unwrap()
                }}
              />
              <DataTablePagination
                page={safePage}
                pageSize={PAGE_SIZE}
                totalItems={totalItems}
                onPageChange={setPage}
              />
            </>
          )}
        </CardContent>
      </Card>

      <UserFormModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onSubmit={async (data: NewUserInput) => {
          await dispatch(addUser(data)).unwrap()
        }}
      />
    </div>
  )
}
