import { faker } from '@faker-js/faker'
import {
  USER_PERMISSIONS,
  USER_ROLES,
  type User,
  type UserPermission,
  type UserRole,
} from '../types/user.types'
import { staticSeedUsers } from './seed-static-users'

faker.seed(42_424)

const FAKER_USER_COUNT = 42

const ROLES: UserRole[] = [...USER_ROLES]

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

function buildFakerUser(): User {
  const role = faker.helpers.arrayElement(ROLES)
  const first = faker.person.firstName()
  const last = faker.person.lastName()
  const hasLogin = faker.datatype.boolean({ probability: 0.78 })

  return {
    id: faker.string.uuid(),
    name: `${first} ${last}`,
    email: faker.internet
      .email({ firstName: first, lastName: last })
      .toLowerCase(),
    role,
    isActive: faker.datatype.boolean({ probability: 0.88 }),
    lastLoginAt: hasLogin
      ? faker.date.recent({ days: 28 }).toISOString()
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
