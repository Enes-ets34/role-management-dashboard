import type { LoginFormValues } from '../schemas/login.schema'
import type { RegisterFormValues } from '../schemas/register.schema'

export function normalizeLoginFormValues(
  values: LoginFormValues
): LoginFormValues {
  return { email: values.email.trim() }
}

export function normalizeRegisterFormValues(
  values: RegisterFormValues
): RegisterFormValues {
  return {
    ...values,
    name: values.name.trim(),
    email: values.email.trim(),
  }
}
