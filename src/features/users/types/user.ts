export const USER_ROLES = ['Admin', 'Doctor', 'Patient'] as const
export type UserRole = (typeof USER_ROLES)[number]

export const USER_PERMISSIONS = [
  'read',
  'write',
  'delete',
  'manage_users',
] as const
export type UserPermission = (typeof USER_PERMISSIONS)[number]

export interface User {
  id: string
  name: string
  role: UserRole
  permissions: UserPermission[]
}

export type NewUserInput = Omit<User, 'id'>
