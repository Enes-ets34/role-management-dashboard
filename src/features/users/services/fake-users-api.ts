import type { ZodError } from 'zod'
import { initialUsers } from '../data/initial-users'
import { newUserInputSchema } from '../schemas/user.schema'
import type { NewUserInput, User, UserRole } from '../types/user'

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

let inMemoryUsers: User[] = cloneUsers(initialUsers)

function normalizeName(name: string): string {
  return name.trim().toLowerCase()
}

function firstSchemaMessage(error: ZodError): string {
  return error.issues[0]?.message ?? 'Girdi doğrulanamadı.'
}

export async function getUsers(): Promise<User[]> {
  await delay()
  return cloneUsers(inMemoryUsers)
}

export async function addUser(input: NewUserInput): Promise<User> {
  await delay()
  const parsed = newUserInputSchema.safeParse(input)
  if (!parsed.success) {
    throw new Error(firstSchemaMessage(parsed.error))
  }
  const body = parsed.data
  const key = normalizeName(body.name)
  if (inMemoryUsers.some((u) => normalizeName(u.name) === key)) {
    throw new Error('Bu isimde bir kullanıcı zaten kayıtlı.')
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
