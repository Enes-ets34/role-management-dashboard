import type { FieldConfig } from '@/components/ui/form.types'
import type { RegisterFormValues } from '@/features/users/schemas/register.schema'
import {
  REGISTRATION_ROLES,
  type RegistrationRole,
} from '@/features/users/types/user.types'

const REGISTRATION_ROLE_LABELS: Record<RegistrationRole, string> = {
  Doctor: 'Doktor',
  Patient: 'Hasta',
}

const roleOptions = REGISTRATION_ROLES.map((r) => ({
  value: r,
  label: REGISTRATION_ROLE_LABELS[r],
}))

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
