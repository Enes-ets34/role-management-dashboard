import type { z } from 'zod'
import {
  USER_ACCOUNT_STATUS,
  type NewUserInput,
  type UserPermission,
} from '../types/user.types'
import { newUserInputSchema, registrationRoleSchema } from './user.schema'

export const registerFormSchema = newUserInputSchema
  .pick({ name: true, email: true })
  .extend({
    role: registrationRoleSchema,
  })

export type RegisterFormValues = z.infer<typeof registerFormSchema>

function defaultPermissionsForRegistrationRole(
  role: RegisterFormValues['role']
): UserPermission[] {
  return role === 'Patient' ? ['read'] : ['read', 'write', 'delete']
}

export function registerFormValuesToNewUserInput(
  values: RegisterFormValues
): NewUserInput {
  return {
    name: values.name,
    email: values.email,
    role: values.role,
    status: USER_ACCOUNT_STATUS.active,
    permissions: defaultPermissionsForRegistrationRole(values.role),
  }
}
