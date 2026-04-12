export type UsersManagementCapabilities = {
  canCreateUser: boolean
  canDeleteUsers: boolean
  canBulkDelete: boolean
  canUpdateRoles: boolean
  canSelectRows: boolean
}

export const FULL_USERS_MANAGEMENT_CAPABILITIES: UsersManagementCapabilities = {
  canCreateUser: true,
  canDeleteUsers: true,
  canBulkDelete: true,
  canUpdateRoles: true,
  canSelectRows: true,
}

export const DOCTOR_USERS_MANAGEMENT_CAPABILITIES: UsersManagementCapabilities =
  {
    canCreateUser: false,
    canDeleteUsers: false,
    canBulkDelete: false,
    canUpdateRoles: false,
    canSelectRows: false,
  }
