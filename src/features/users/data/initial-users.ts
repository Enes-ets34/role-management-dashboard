import type { User } from '../types/user'

export const initialUsers: User[] = [
  {
    id: 'u-1001',
    name: 'Ayşe Yılmaz',
    role: 'Admin',
    permissions: ['read', 'write', 'delete', 'manage_users'],
  },
  {
    id: 'u-1002',
    name: 'Mehmet Kaya',
    role: 'Doctor',
    permissions: ['read', 'write'],
  },
  {
    id: 'u-1003',
    name: 'Zeynep Demir',
    role: 'Doctor',
    permissions: ['read'],
  },
  {
    id: 'u-1004',
    name: 'Can Arslan',
    role: 'Patient',
    permissions: ['read'],
  },
  {
    id: 'u-1005',
    name: 'Elif Şahin',
    role: 'Patient',
    permissions: ['read', 'write'],
  },
]
