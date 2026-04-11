export const USER_ROLES = ['Admin', 'Doctor', 'Patient'] as const
export type UserRole = (typeof USER_ROLES)[number]

export const USER_ROLE: { [K in UserRole]: K } = {
  Admin: 'Admin',
  Doctor: 'Doctor',
  Patient: 'Patient',
}

export const REGISTRATION_ROLES = ['Doctor', 'Patient'] as const
export type RegistrationRole = (typeof REGISTRATION_ROLES)[number]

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
  email: string
  role: UserRole
  isActive: boolean
  lastLoginAt?: string
  permissions: UserPermission[]
}

export type NewUserInput = Omit<User, 'id' | 'lastLoginAt'>

export type ListUsersParams = {
  page?: number
  pageSize?: number
  search?: string
  role?: UserRole | 'all'
}

export type ListUsersResult = {
  items: User[]
  total: number
  page: number
  pageSize: number
}

export type UserDirectorySummary = {
  totalUsers: number
  activeUsers: number
  adminCount: number
  doctorCount: number
  patientCount: number
  recentLogins: Array<Pick<User, 'id' | 'name' | 'lastLoginAt'>>
}
