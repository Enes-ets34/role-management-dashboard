import { useId, useMemo } from 'react'
import { Badge } from '@/components/ui/badge'
import { Select } from '@/components/ui/select'
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
  DataTableSelectHeaderCell,
  DataTableSelectRowCell,
} from '@/components/data-table'
import {
  userRoleBadgeVariant,
  userStatusBadgeVariant,
} from '../lib/user-badge-variants'
import { userRoleLabel, userRoleSelectOptions } from '../lib/user-role-label'
import {
  USER_ACCOUNT_STATUS,
  USER_GENDER_LABELS,
  type User,
  type UserPermission,
  type UserRole,
  USER_ROLES,
} from '../types/user.types'
import { UserRowActionsMenu } from './user-row-actions-menu'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

const roleOptions = userRoleSelectOptions(USER_ROLES)

function formatIsoDate(iso: string | undefined): string {
  if (!iso) return '—'
  try {
    return new Date(iso).toLocaleString('tr-TR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    })
  } catch {
    return '—'
  }
}

export type UsersTableProps = {
  users: User[]
  mutationBusy: boolean
  selectedRowIds: string[]
  onSelectedRowIdsChange: (ids: string[]) => void
  onViewUser: (user: User) => void
  onRoleChange: (id: string, role: UserRole) => void | Promise<void>
  onDelete: (id: string) => Promise<void>
  canSelectRows?: boolean
  canUpdateRoles?: boolean
  canDeleteRows?: boolean
}

export function UsersTable({
  users,
  mutationBusy,
  selectedRowIds,
  onSelectedRowIdsChange,
  onViewUser,
  onRoleChange,
  onDelete,
  canSelectRows = true,
  canUpdateRoles = true,
  canDeleteRows = true,
}: UsersTableProps) {
  const selectAllCheckboxId = useId()

  const pageIds = useMemo(() => users.map((u) => u.id), [users])
  const selectedSet = useMemo(() => new Set(selectedRowIds), [selectedRowIds])

  const allPageSelected =
    pageIds.length > 0 && pageIds.every((id) => selectedSet.has(id))
  const somePageSelected = pageIds.some((id) => selectedSet.has(id))
  const headerIndeterminate = somePageSelected && !allPageSelected

  return (
    <DataTable aria-label='Kullanıcı listesi'>
      <DataTableHead>
        {canSelectRows ? (
          <DataTableSelectHeaderCell
            checkboxId={selectAllCheckboxId}
            checked={allPageSelected}
            indeterminate={headerIndeterminate}
            disabled={mutationBusy || pageIds.length === 0}
            onCheckedChange={(checked) => {
              if (checked) onSelectedRowIdsChange([...pageIds])
              else onSelectedRowIdsChange([])
            }}
          />
        ) : null}
        <DataTableHeaderCell>Ad</DataTableHeaderCell>
        <DataTableHeaderCell className='hidden sm:table-cell'>
          E-posta
        </DataTableHeaderCell>
        <DataTableHeaderCell>Durum</DataTableHeaderCell>
        <DataTableHeaderCell className='hidden lg:table-cell'>
          Bölüm
        </DataTableHeaderCell>
        <DataTableHeaderCell className='hidden xl:table-cell'>
          Yaş
        </DataTableHeaderCell>
        <DataTableHeaderCell className='hidden xl:table-cell'>
          Cinsiyet
        </DataTableHeaderCell>
        <DataTableHeaderCell className='hidden md:table-cell'>
          Son giriş
        </DataTableHeaderCell>
        <DataTableHeaderCell className='hidden lg:table-cell'>
          Son ziyaret
        </DataTableHeaderCell>
        <DataTableHeaderCell>Rol</DataTableHeaderCell>
        {canUpdateRoles ? (
          <DataTableHeaderCell className='hidden min-[1100px]:table-cell'>
            Rol güncelle
          </DataTableHeaderCell>
        ) : null}
        <DataTableHeaderCell className='hidden min-[1100px]:table-cell'>
          İzinler
        </DataTableHeaderCell>
        <DataTableHeaderCell className='text-right'>
          İşlemler
        </DataTableHeaderCell>
      </DataTableHead>
      <DataTableBody>
        {users.map((u) => (
          <DataTableRow
            key={u.id}
            selected={canSelectRows && selectedSet.has(u.id)}
          >
            {canSelectRows ? (
              <DataTableSelectRowCell
                rowId={u.id}
                checked={selectedSet.has(u.id)}
                disabled={mutationBusy}
                aria-label={`${u.name} satırını seç`}
                onCheckedChange={(checked) => {
                  if (checked) {
                    if (!selectedSet.has(u.id)) {
                      onSelectedRowIdsChange([...selectedRowIds, u.id])
                    }
                  } else {
                    onSelectedRowIdsChange(
                      selectedRowIds.filter((id) => id !== u.id)
                    )
                  }
                }}
              />
            ) : null}
            <DataTableCell>
              <div className='flex flex-col gap-0.5'>
                <span className='font-medium'>{u.name}</span>
                <span className='text-xs text-muted-foreground sm:hidden'>
                  {u.email}
                </span>
              </div>
            </DataTableCell>
            <DataTableCell className='hidden max-w-[14rem] truncate text-muted-foreground sm:table-cell'>
              {u.email}
            </DataTableCell>
            <DataTableCell>
              <Badge variant={userStatusBadgeVariant(u.status)}>
                {u.status === USER_ACCOUNT_STATUS.active ? 'Aktif' : 'Pasif'}
              </Badge>
            </DataTableCell>
            <DataTableCell className='hidden max-w-[10rem] truncate text-muted-foreground lg:table-cell'>
              {u.department ?? '—'}
            </DataTableCell>
            <DataTableCell className='hidden tabular-nums text-muted-foreground xl:table-cell'>
              {u.age ?? '—'}
            </DataTableCell>
            <DataTableCell className='hidden text-muted-foreground xl:table-cell'>
              {u.gender ? USER_GENDER_LABELS[u.gender] : '—'}
            </DataTableCell>
            <DataTableCell className='hidden whitespace-nowrap tabular-nums text-muted-foreground md:table-cell'>
              {formatIsoDate(u.lastLoginAt)}
            </DataTableCell>
            <DataTableCell className='hidden whitespace-nowrap tabular-nums text-muted-foreground lg:table-cell'>
              {formatIsoDate(u.lastVisitAt)}
            </DataTableCell>
            <DataTableCell>
              <Badge variant={userRoleBadgeVariant(u.role)}>
                {userRoleLabel(u.role)}
              </Badge>
            </DataTableCell>
            {canUpdateRoles ? (
              <DataTableCell className='hidden min-w-[12rem] min-[1100px]:table-cell'>
                <Select<UserRole>
                  id={`user-role-${u.id}`}
                  label={`${u.name} rolünü güncelle`}
                  value={u.role}
                  onChange={(role) => onRoleChange(u.id, role)}
                  options={roleOptions}
                  disabled={mutationBusy}
                  buttonClassName='h-9'
                  hideLabel
                />
              </DataTableCell>
            ) : null}
            <DataTableCell className='hidden max-w-xs text-muted-foreground min-[1100px]:table-cell'>
              <span className='sr-only'>İzinler: </span>
              {u.permissions.map((p) => PERM_LABELS[p]).join(', ')}
            </DataTableCell>
            <DataTableCell className='text-right'>
              <UserRowActionsMenu
                user={u}
                disabled={mutationBusy}
                onViewUser={onViewUser}
                onDelete={canDeleteRows ? () => onDelete(u.id) : undefined}
                onUpdateRole={
                  canUpdateRoles
                    ? (role) => onRoleChange(u.id, role)
                    : undefined
                }
              />
            </DataTableCell>
          </DataTableRow>
        ))}
      </DataTableBody>
    </DataTable>
  )
}
