import { screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { UsersManagementView } from '@/features/users/components/users-management-view'
import { staticSeedUsers } from '@/features/users/data/seed-static-users'
import type { ListUsersParams } from '@/features/users/types/user.types'
import { renderWithStore } from './test-utils'

vi.mock('@/lib/toast', () => ({
  toast: {
    success: vi.fn(),
    error: vi.fn(),
  },
}))

const apiMocks = vi.hoisted(() => ({
  listUsers: vi.fn(),
  getDirectorySummary: vi.fn(),
  authenticateByEmail: vi.fn(),
  addUser: vi.fn(),
  updateUserRole: vi.fn(),
  deleteUser: vi.fn(),
}))

vi.mock('@/features/users/services/fake-users-api', () => apiMocks)

function cloneDataset() {
  return staticSeedUsers.map((u) => ({
    ...u,
    permissions: [...u.permissions],
  }))
}

function applyListFilters(
  users: ReturnType<typeof cloneDataset>,
  params: ListUsersParams
) {
  let out = users
  const q = (params.search ?? '').trim().toLowerCase()
  if (q) {
    out = out.filter(
      (u) =>
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.department?.toLowerCase().includes(q) ?? false)
    )
  }
  if (params.roles?.length) {
    const set = new Set(params.roles)
    out = out.filter((u) => set.has(u.role))
  }
  if (params.statuses?.length) {
    const set = new Set(params.statuses)
    out = out.filter((u) => set.has(u.status))
  }
  if (params.genders?.length) {
    const set = new Set(params.genders)
    out = out.filter((u) => u.gender != null && set.has(u.gender))
  }
  if (params.department && params.department !== 'all') {
    const d = params.department.trim().toLowerCase()
    out = out.filter((u) => u.department?.trim().toLowerCase() === d)
  }
  if (params.ageMin != null && Number.isFinite(params.ageMin)) {
    out = out.filter((u) => u.age != null && u.age >= params.ageMin!)
  }
  if (params.ageMax != null && Number.isFinite(params.ageMax)) {
    out = out.filter((u) => u.age != null && u.age <= params.ageMax!)
  }
  return out
}

function paginateList(
  filtered: ReturnType<typeof cloneDataset>,
  params: ListUsersParams
) {
  const pageSize = Math.max(1, Math.min(params.pageSize ?? 10, 100))
  const requestedPage = Math.max(1, params.page ?? 1)
  const total = filtered.length
  const totalPages = Math.max(1, Math.ceil(total / pageSize))
  const page = Math.min(requestedPage, totalPages)
  const start = (page - 1) * pageSize
  const items = filtered
    .slice(start, start + pageSize)
    .map((u) => ({ ...u, permissions: [...u.permissions] }))
  return { items, total, page, pageSize }
}

describe('UsersManagementView', () => {
  beforeEach(() => {
    apiMocks.listUsers.mockImplementation(async (params: ListUsersParams) => {
      const filtered = applyListFilters(cloneDataset(), params)
      return paginateList(filtered, params)
    })
    apiMocks.getDirectorySummary.mockImplementation(async () => {
      const list = staticSeedUsers
      return {
        totalUsers: list.length,
        activeUsers: list.filter((u) => u.status === 'active').length,
        adminCount: list.filter((u) => u.role === 'Admin').length,
        doctorCount: list.filter((u) => u.role === 'Doctor').length,
        patientCount: list.filter((u) => u.role === 'Patient').length,
        recentLogins: [],
      }
    })
  })

  it('narrows the table when searching by name', async () => {
    const user = userEvent.setup()
    renderWithStore(<UsersManagementView />)

    await screen.findByText('Ayşe Yılmaz')

    const search = screen.getByRole('searchbox')
    await user.type(search, 'Ayşe')

    await waitFor(
      () => {
        expect(screen.getByText('Ayşe Yılmaz')).toBeInTheDocument()
        expect(screen.queryByText('Mehmet Kaya')).not.toBeInTheDocument()
        expect(screen.queryByText('Can Arslan')).not.toBeInTheDocument()
      },
      { timeout: 4000 }
    )
  })

  it('shows only users with the selected role', async () => {
    const user = userEvent.setup()
    renderWithStore(<UsersManagementView />)

    await screen.findByText('Mehmet Kaya')

    await user.click(screen.getByRole('button', { name: /^Rol$/i }))

    const doktor = await screen.findByRole('checkbox', { name: /Doktor/i })
    await user.click(doktor)

    await waitFor(() => {
      expect(screen.getByText('Mehmet Kaya')).toBeInTheDocument()
      expect(screen.queryByText('Ayşe Yılmaz')).not.toBeInTheDocument()
      expect(screen.queryByText('Can Arslan')).not.toBeInTheDocument()
    })
  })

  it('shows empty state when search matches nothing', async () => {
    const user = userEvent.setup()
    renderWithStore(<UsersManagementView />)

    await screen.findByText('Ayşe Yılmaz')

    const search = screen.getByRole('searchbox')
    await user.type(search, '__no_such_user__')

    expect(
      await screen.findByText('Sonuç bulunamadı', {}, { timeout: 4000 })
    ).toBeInTheDocument()
  })
})
