import { Badge } from '@/components/ui/badge'
import { Select } from '@/components/ui/select'
import {
  DataTable,
  DataTableBody,
  DataTableCell,
  DataTableHead,
  DataTableHeaderCell,
  DataTableRow,
} from '@/components/data-table'
import {
  type User,
  type UserPermission,
  type UserRole,
  USER_ROLES,
} from '../types/user.types'
import { DeleteUserButton } from './delete-user-button'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

const roleOptions = USER_ROLES.map((r) => ({ value: r, label: r }))

function roleBadgeVariant(role: UserRole): 'primary' | 'secondary' | 'outline' {
  if (role === 'Admin') return 'primary'
  if (role === 'Doctor') return 'secondary'
  return 'outline'
}

function formatLastLogin(iso: string | undefined): string {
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
  onRoleChange: (id: string, role: UserRole) => void
  onDelete: (id: string) => Promise<void>
}

export function UsersTable({
  users,
  mutationBusy,
  onRoleChange,
  onDelete,
}: UsersTableProps) {
  return (
    <DataTable aria-label='Kullanıcı listesi'>
      <DataTableHead>
        <DataTableHeaderCell>Ad</DataTableHeaderCell>
        <DataTableHeaderCell>E-posta</DataTableHeaderCell>
        <DataTableHeaderCell>Durum</DataTableHeaderCell>
        <DataTableHeaderCell>Son giriş</DataTableHeaderCell>
        <DataTableHeaderCell>Rol</DataTableHeaderCell>
        <DataTableHeaderCell>Rol güncelle</DataTableHeaderCell>
        <DataTableHeaderCell>İzinler</DataTableHeaderCell>
        <DataTableHeaderCell className='text-right'>İşlem</DataTableHeaderCell>
      </DataTableHead>
      <DataTableBody>
        {users.map((u) => (
          <DataTableRow key={u.id}>
            <DataTableCell>
              <span className='font-medium'>{u.name}</span>
            </DataTableCell>
            <DataTableCell className='max-w-[14rem] truncate text-muted-foreground'>
              {u.email}
            </DataTableCell>
            <DataTableCell>
              <Badge variant={u.isActive ? 'secondary' : 'outline'}>
                {u.isActive ? 'Aktif' : 'Pasif'}
              </Badge>
            </DataTableCell>
            <DataTableCell className='whitespace-nowrap tabular-nums text-muted-foreground'>
              {formatLastLogin(u.lastLoginAt)}
            </DataTableCell>
            <DataTableCell>
              <Badge variant={roleBadgeVariant(u.role)}>{u.role}</Badge>
            </DataTableCell>
            <DataTableCell className='min-w-[12rem]'>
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
            <DataTableCell className='max-w-xs text-muted-foreground'>
              <span className='sr-only'>İzinler: </span>
              {u.permissions.map((p) => PERM_LABELS[p]).join(', ')}
            </DataTableCell>
            <DataTableCell className='text-right'>
              <DeleteUserButton
                userId={u.id}
                userName={u.name}
                disabled={mutationBusy}
                onConfirm={() => onDelete(u.id)}
              />
            </DataTableCell>
          </DataTableRow>
        ))}
      </DataTableBody>
    </DataTable>
  )
}
