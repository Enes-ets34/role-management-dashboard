import type { BadgeProps } from '@/components/ui/badge'
import {
  USER_ACCOUNT_STATUS,
  USER_ROLE,
  type UserAccountStatus,
  type UserRole,
} from '../types/user.types'

const ROLE_BADGE_VARIANT = {
  [USER_ROLE.Admin]: 'primary',
  [USER_ROLE.Doctor]: 'secondary',
  [USER_ROLE.Patient]: 'info',
} as const satisfies Record<UserRole, NonNullable<BadgeProps['variant']>>

export function userRoleBadgeVariant(
  role: UserRole
): (typeof ROLE_BADGE_VARIANT)[UserRole] {
  return ROLE_BADGE_VARIANT[role]
}

export function userStatusBadgeVariant(
  status: UserAccountStatus
): 'success' | 'neutral' {
  return status === USER_ACCOUNT_STATUS.active ? 'success' : 'neutral'
}
