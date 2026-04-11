import type { User } from '../types/user.types'

export const staticSeedUsers: User[] = [
  {
    id: 'u-seed-ayse',
    name: 'Ayşe Yılmaz',
    email: 'ayse.yilmaz@kurum.demo',
    role: 'Admin',
    isActive: true,
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    permissions: ['read', 'write', 'delete', 'manage_users'],
  },
  {
    id: 'u-seed-mehmet',
    name: 'Mehmet Kaya',
    email: 'mehmet.kaya@kurum.demo',
    role: 'Doctor',
    isActive: true,
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    permissions: ['read', 'write'],
  },
  {
    id: 'u-seed-can',
    name: 'Can Arslan',
    email: 'can.arslan@kurum.demo',
    role: 'Patient',
    isActive: true,
    lastLoginAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    permissions: ['read'],
  },
]
