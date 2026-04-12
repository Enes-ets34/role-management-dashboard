import { USER_ROLE_LABELS, type UserRole } from '../types/user.types'

export function userRoleLabel(role: UserRole): string {
  return USER_ROLE_LABELS[role]
}

export function userRoleSelectOptions(
  roles: readonly UserRole[]
): { value: UserRole; label: string }[] {
  return roles.map((r) => ({ value: r, label: userRoleLabel(r) }))
}
