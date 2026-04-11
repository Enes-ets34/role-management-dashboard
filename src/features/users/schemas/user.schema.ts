import { z } from 'zod'
import {
  REGISTRATION_ROLES,
  USER_PERMISSIONS,
  USER_ROLES,
} from '../types/user.types'

export const userRoleSchema = z.enum(USER_ROLES)

export const registrationRoleSchema = z.enum(REGISTRATION_ROLES)

export const userPermissionSchema = z.enum(USER_PERMISSIONS)

export const newUserInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'İsim zorunludur.' })
    .min(2, { message: 'İsim en az 2 karakter olmalıdır.' }),
  email: z
    .string()
    .trim()
    .min(1, { message: 'E-posta zorunludur.' })
    .email({ message: 'Geçerli bir e-posta adresi girin.' }),
  role: userRoleSchema,
  isActive: z.boolean(),
  permissions: z
    .array(userPermissionSchema)
    .min(1, { message: 'En az bir izin seçmelisiniz.' }),
})

export type NewUserInputParsed = z.infer<typeof newUserInputSchema>
