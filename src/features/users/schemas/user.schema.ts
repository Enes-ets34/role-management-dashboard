import { z } from 'zod'
import { USER_PERMISSIONS, USER_ROLES } from '../types/user'

export const userRoleSchema = z.enum(USER_ROLES)

export const userPermissionSchema = z.enum(USER_PERMISSIONS)

export const newUserInputSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, { message: 'İsim zorunludur.' })
    .min(2, { message: 'İsim en az 2 karakter olmalıdır.' }),
  role: userRoleSchema,
  permissions: z
    .array(userPermissionSchema)
    .min(1, { message: 'En az bir izin seçmelisiniz.' }),
})

export type NewUserInputParsed = z.infer<typeof newUserInputSchema>
