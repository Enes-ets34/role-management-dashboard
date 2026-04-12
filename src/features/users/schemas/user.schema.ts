import { z } from 'zod'
import {
  REGISTRATION_ROLES,
  USER_ACCOUNT_STATUSES,
  USER_GENDERS,
  USER_PERMISSIONS,
  USER_ROLES,
} from '../types/user.types'

export const userRoleSchema = z.enum(USER_ROLES)

export const registrationRoleSchema = z.enum(REGISTRATION_ROLES)

export const userPermissionSchema = z.enum(USER_PERMISSIONS)

export const userGenderSchema = z.enum(USER_GENDERS)

export const userAccountStatusSchema = z.enum(USER_ACCOUNT_STATUSES)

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
  status: userAccountStatusSchema,
  age: z.preprocess((val) => {
    if (val === '' || val === undefined || val === null) return undefined
    const n = Number(val)
    return Number.isFinite(n) ? n : undefined
  }, z.number().int().min(0).max(130).optional()),
  gender: z.preprocess(
    (val) =>
      val === '' || val === undefined || val === null ? undefined : val,
    userGenderSchema.optional()
  ),
  department: z
    .string()
    .trim()
    .max(120, { message: 'Bölüm adı çok uzun.' })
    .optional()
    .transform((s) => (s === '' ? undefined : s)),
  permissions: z
    .array(userPermissionSchema)
    .min(1, { message: 'En az bir izin seçmelisiniz.' }),
})

export type NewUserInputParsed = z.infer<typeof newUserInputSchema>
