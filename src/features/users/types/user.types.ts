export const USER_ROLES = ['Admin', 'Doctor', 'Patient'] as const
export type UserRole = (typeof USER_ROLES)[number]

export const USER_ROLE: { [K in UserRole]: K } = {
  Admin: 'Admin',
  Doctor: 'Doctor',
  Patient: 'Patient',
}

export const USER_ROLE_LABELS: Record<UserRole, string> = {
  Admin: 'Yönetici',
  Doctor: 'Doktor',
  Patient: 'Hasta',
}

export const REGISTRATION_ROLES = [USER_ROLE.Doctor, USER_ROLE.Patient] as const
export type RegistrationRole = (typeof REGISTRATION_ROLES)[number]

export const USER_PERMISSIONS = [
  'read',
  'write',
  'delete',
  'manage_users',
] as const
export type UserPermission = (typeof USER_PERMISSIONS)[number]

export const USER_GENDERS = ['Male', 'Female', 'Other'] as const
export type UserGender = (typeof USER_GENDERS)[number]

export const USER_GENDER: { [K in UserGender]: K } = {
  Male: 'Male',
  Female: 'Female',
  Other: 'Other',
}

export const USER_GENDER_LABELS: Record<UserGender, string> = {
  Male: 'Erkek',
  Female: 'Kadın',
  Other: 'Diğer',
}

export const USER_ACCOUNT_STATUSES = ['active', 'inactive'] as const
export type UserAccountStatus = (typeof USER_ACCOUNT_STATUSES)[number]

export const USER_ACCOUNT_STATUS: { [K in UserAccountStatus]: K } = {
  active: 'active',
  inactive: 'inactive',
}

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserAccountStatus
  age?: number
  gender?: UserGender
  department?: string
  lastLoginAt?: string
  lastVisitAt?: string
  permissions: UserPermission[]
}

export type NewUserInput = Omit<User, 'id' | 'lastLoginAt' | 'lastVisitAt'>

export type ListUsersParams = {
  page?: number
  pageSize?: number
  search?: string
  roles?: UserRole[]
  statuses?: UserAccountStatus[]
  genders?: UserGender[]
  department?: string | 'all'
  ageMin?: number
  ageMax?: number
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
