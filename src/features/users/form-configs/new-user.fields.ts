import type { RefObject } from 'react'
import type { FieldConfig } from '@/components/ui/form.types'
import {
  USER_PERMISSIONS,
  USER_ROLES,
  type NewUserInput,
  type UserPermission,
} from '@/features/users/types/user.types'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

const roleOptions = USER_ROLES.map((r) => ({ value: r, label: r }))

export function createNewUserFormFields(
  nameInputRef: RefObject<HTMLInputElement | null>
): FieldConfig<NewUserInput>[] {
  return [
    {
      type: 'text',
      name: 'name',
      label: 'Ad soyad',
      autoComplete: 'name',
      required: true,
      assignInputRef: nameInputRef,
    },
    {
      type: 'email',
      name: 'email',
      label: 'E-posta',
      autoComplete: 'email',
      required: true,
    },
    {
      type: 'select',
      name: 'role',
      label: 'Rol',
      options: roleOptions,
      required: true,
    },
    {
      type: 'checkbox',
      name: 'isActive',
      label: 'Hesap aktif',
    },
    {
      type: 'permissionGroup',
      name: 'permissions',
      legend: 'İzinler',
      hint: 'En az bir izin seçin.',
      hintId: 'perm-hint',
      errorId: 'permissions-error',
      permissions: USER_PERMISSIONS,
      labels: PERM_LABELS,
    },
  ]
}
