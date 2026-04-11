import type { FieldConfig } from '@/components/ui/form.types'
import type { LoginFormValues } from '@/features/users/schemas/login.schema'

export const LOGIN_FORM_FIELDS: FieldConfig<LoginFormValues>[] = [
  {
    type: 'email',
    name: 'email',
    label: 'E-posta',
    autoComplete: 'email',
    required: true,
    hint: 'Örn. ayse.yilmaz@kurum.demo (Yönetici), mehmet.kaya@kurum.demo (Doktor), can.arslan@kurum.demo (Hasta)',
  },
]
