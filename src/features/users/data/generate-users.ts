import { faker } from '@faker-js/faker'
import {
  USER_ACCOUNT_STATUS,
  USER_PERMISSIONS,
  USER_ROLES,
  type User,
  type UserAccountStatus,
  type UserGender,
  type UserPermission,
  type UserRole,
} from '../types/user.types'
import { staticSeedUsers } from './seed-static-users'

faker.seed(42_424)

const FAKER_USER_COUNT = 1250

const ROLES: UserRole[] = [...USER_ROLES]

export const HEALTHCARE_DEPARTMENT_POOL = [
  'Acil Servis',
  'Kardiyoloji',
  'Nöroloji',
  'Ortopedi',
  'Pediatri',
  'Poliklinik',
  'Radyoloji',
  'Laboratuvar',
  'Yönetim',
  'Eczane',
] as const

const DEPARTMENTS = HEALTHCARE_DEPARTMENT_POOL

const GENDERS: UserGender[] = ['Male', 'Female', 'Other']

function randomPermissions(role: UserRole): UserPermission[] {
  const pool = [...USER_PERMISSIONS]
  if (role === 'Patient') {
    return faker.helpers.arrayElements(
      pool.filter((p) => p === 'read' || p === 'write'),
      { min: 1, max: 2 }
    )
  }
  if (role === 'Doctor') {
    return faker.helpers.arrayElements(
      pool.filter((p) => p !== 'manage_users'),
      { min: 1, max: 3 }
    )
  }
  return [...pool]
}

function randomStatus(): UserAccountStatus {
  return faker.datatype.boolean({ probability: 0.88 })
    ? USER_ACCOUNT_STATUS.active
    : USER_ACCOUNT_STATUS.inactive
}

function buildFakerUser(): User {
  const role = faker.helpers.arrayElement(ROLES)
  const first = faker.person.firstName()
  const last = faker.person.lastName()
  const hasLogin = faker.datatype.boolean({ probability: 0.78 })
  const hasVisit = faker.datatype.boolean({ probability: 0.72 })

  return {
    id: faker.string.uuid(),
    name: `${first} ${last}`,
    email: faker.internet
      .email({ firstName: first, lastName: last })
      .toLowerCase(),
    role,
    status: randomStatus(),
    age: faker.number.int({ min: 18, max: 85 }),
    gender: faker.helpers.arrayElement(GENDERS),
    department: faker.helpers.arrayElement([...DEPARTMENTS]),
    lastLoginAt: hasLogin
      ? faker.date.recent({ days: 28 }).toISOString()
      : undefined,
    lastVisitAt: hasVisit
      ? faker.date.recent({ days: 90 }).toISOString()
      : undefined,
    permissions: randomPermissions(role),
  }
}

export function buildMockUserDataset(): User[] {
  const generated = Array.from({ length: FAKER_USER_COUNT }, () =>
    buildFakerUser()
  )
  return [...staticSeedUsers, ...generated]
}

export { staticSeedUsers }
