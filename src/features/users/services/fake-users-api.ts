import type { ZodError } from 'zod'
import { buildMockUserDataset } from '../data/generate-users'
import { newUserInputSchema } from '../schemas/user.schema'
import {
  USER_ACCOUNT_STATUS,
  USER_ROLE,
  type ListUsersParams,
  type ListUsersResult,
  type NewUserInput,
  type User,
  type UserDirectorySummary,
  type UserRole,
} from '../types/user.types'

const API_DELAY_MS = 380

function delay(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, API_DELAY_MS)
  })
}

function cloneUsers(list: User[]): User[] {
  return list.map((u) => ({
    ...u,
    permissions: [...u.permissions],
  }))
}

let inMemoryUsers: User[] = cloneUsers(buildMockUserDataset())

function normalizeName(name: string): string {
  return name.trim().toLowerCase()
}

function normalizeEmail(email: string): string {
  return email.trim().toLowerCase()
}

function firstSchemaMessage(error: ZodError): string {
  return error.issues[0]?.message ?? 'Girdi doğrulanamadı.'
}

export async function authenticateByEmail(email: string): Promise<User | null> {
  await delay()
  const key = normalizeEmail(email)
  const found = inMemoryUsers.find((u) => normalizeEmail(u.email) === key)
  if (!found) return null
  if (found.status !== USER_ACCOUNT_STATUS.active) return null
  return { ...found, permissions: [...found.permissions] }
}

function filterUsers(list: User[], params: ListUsersParams): User[] {
  const {
    search = '',
    roles,
    statuses,
    genders,
    department = 'all',
    ageMin,
    ageMax,
  } = params

  let out = list
  const q = search.trim().toLowerCase()
  if (q) {
    out = out.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.department?.toLowerCase().includes(q) ?? false)
    )
  }
  if (roles && roles.length > 0) {
    const set = new Set(roles)
    out = out.filter((u) => set.has(u.role))
  }
  if (statuses && statuses.length > 0) {
    const set = new Set(statuses)
    out = out.filter((u) => set.has(u.status))
  }
  if (genders && genders.length > 0) {
    const set = new Set(genders)
    out = out.filter((u) => u.gender != null && set.has(u.gender))
  }
  if (department && department !== 'all') {
    const d = department.trim().toLowerCase()
    out = out.filter((u) => u.department?.trim().toLowerCase() === d)
  }
  if (ageMin != null && Number.isFinite(ageMin)) {
    out = out.filter((u) => u.age != null && u.age >= ageMin)
  }
  if (ageMax != null && Number.isFinite(ageMax)) {
    out = out.filter((u) => u.age != null && u.age <= ageMax)
  }
  return out
}

export async function listUsers(
  params: ListUsersParams = {}
): Promise<ListUsersResult> {
  await delay()
  const pageSize = Math.max(1, Math.min(params.pageSize ?? 10, 100))
  const requestedPage = Math.max(1, params.page ?? 1)

  const filtered = filterUsers(inMemoryUsers, params)
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(requestedPage, totalPages)
  const start = (page - 1) * pageSize
  const items = cloneUsers(filtered.slice(start, start + pageSize))

  return { items, total, page, pageSize }
}

export async function getDirectorySummary(): Promise<UserDirectorySummary> {
  await delay()
  const list = inMemoryUsers
  const totalUsers = list.length
  const activeUsers = list.filter(
    (u) => u.status === USER_ACCOUNT_STATUS.active
  ).length
  const adminCount = list.filter((u) => u.role === USER_ROLE.Admin).length
  const doctorCount = list.filter((u) => u.role === USER_ROLE.Doctor).length
  const patientCount = list.filter((u) => u.role === USER_ROLE.Patient).length

  const withLogin = list
    .filter((u): u is User & { lastLoginAt: string } => Boolean(u.lastLoginAt))
    .sort(
      (a, b) =>
        new Date(b.lastLoginAt).getTime() - new Date(a.lastLoginAt).getTime()
    )
    .slice(0, 5)
    .map((u) => ({
      id: u.id,
      name: u.name,
      lastLoginAt: u.lastLoginAt,
    }))

  return {
    totalUsers,
    activeUsers,
    adminCount,
    doctorCount,
    patientCount,
    recentLogins: withLogin,
  }
}

export async function addUser(input: NewUserInput): Promise<User> {
  await delay()
  const parsed = newUserInputSchema.safeParse(input)
  if (!parsed.success) {
    throw new Error(firstSchemaMessage(parsed.error))
  }
  const body = parsed.data
  const nameKey = normalizeName(body.name)
  const emailKey = normalizeEmail(body.email)
  if (inMemoryUsers.some((u) => normalizeName(u.name) === nameKey)) {
    throw new Error('Bu isimde bir kullanıcı zaten kayıtlı.')
  }
  if (inMemoryUsers.some((u) => normalizeEmail(u.email) === emailKey)) {
    throw new Error('Bu e-posta ile kayıtlı bir kullanıcı var.')
  }
  const user: User = {
    ...body,
    id: crypto.randomUUID(),
    permissions: [...body.permissions],
  }
  inMemoryUsers = [...inMemoryUsers, user]
  return { ...user, permissions: [...user.permissions] }
}

export async function updateUserRole(
  id: string,
  role: UserRole
): Promise<User> {
  await delay()
  const index = inMemoryUsers.findIndex((u) => u.id === id)
  if (index === -1) {
    throw new Error('Bu kullanıcı bulunamadı.')
  }
  const updated: User = {
    ...inMemoryUsers[index],
    role,
    permissions: [...inMemoryUsers[index].permissions],
  }
  inMemoryUsers = inMemoryUsers.map((u, i) => (i === index ? updated : u))
  return { ...updated, permissions: [...updated.permissions] }
}

export async function deleteUser(id: string): Promise<void> {
  await delay()
  const next = inMemoryUsers.filter((u) => u.id !== id)
  if (next.length === inMemoryUsers.length) {
    throw new Error('Silinecek kullanıcı bulunamadı.')
  }
  inMemoryUsers = next
}
