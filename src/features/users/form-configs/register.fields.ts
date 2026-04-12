import type { FieldConfig } from '@/components/ui/form.types'
import { userRoleSelectOptions } from '@/features/users/lib/user-role-label'
import type { RegisterFormValues } from '@/features/users/schemas/register.schema'
import { REGISTRATION_ROLES } from '@/features/users/types/user.types'

const roleOptions = userRoleSelectOptions(REGISTRATION_ROLES)

export const REGISTER_FORM_FIELDS: FieldConfig<RegisterFormValues>[] = [
  {
    type: 'text',
    name: 'name',
    label: 'Ad soyad',
    autoComplete: 'name',
    required: true,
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
]
