import type { RefObject } from 'react'
import type { FieldConfig } from '@/components/ui/form.types'
import { userRoleSelectOptions } from '@/features/users/lib/user-role-label'
import {
  USER_ACCOUNT_STATUSES,
  USER_GENDERS,
  USER_GENDER_LABELS,
  USER_PERMISSIONS,
  USER_ROLES,
  type NewUserInput,
  type UserAccountStatus,
  type UserPermission,
} from '@/features/users/types/user.types'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

const roleOptions = userRoleSelectOptions(USER_ROLES)

const STATUS_LABELS: Record<UserAccountStatus, string> = {
  active: 'Aktif',
  inactive: 'Pasif',
}

const statusOptions = USER_ACCOUNT_STATUSES.map((s) => ({
  value: s,
  label: STATUS_LABELS[s],
}))

const genderOptions = [
  { value: '', label: 'Belirtilmedi' },
  ...USER_GENDERS.map((g) => ({ value: g, label: USER_GENDER_LABELS[g] })),
]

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
      type: 'text',
      name: 'department',
      label: 'Bölüm / birim',
      hint: 'İsteğe bağlı',
    },
    {
      type: 'number',
      name: 'age',
      label: 'Yaş',
      min: 0,
      max: 130,
      hint: 'İsteğe bağlı',
    },
    {
      type: 'select',
      name: 'gender',
      label: 'Cinsiyet',
      options: genderOptions,
    },
    {
      type: 'select',
      name: 'status',
      label: 'Hesap durumu',
      options: statusOptions,
      required: true,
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
