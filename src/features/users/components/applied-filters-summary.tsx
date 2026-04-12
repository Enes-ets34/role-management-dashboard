import { useAppSelector } from '@/app/hooks'
import { userRoleLabel } from '../lib/user-role-label'
import { selectUsersListAppliedFilters } from '../store/users.selectors'
import {
  USER_GENDER_LABELS,
  type UserGender,
  type UserRole,
} from '../types/user.types'

export function AppliedFiltersSummary() {
  const f = useAppSelector(selectUsersListAppliedFilters)

  const segments: string[] = []
  if (f.appliedSearch.trim()) {
    segments.push(`Arama: "${f.appliedSearch.trim()}"`)
  }
  if (f.appliedRoles.length > 0) {
    segments.push(
      `Rol: ${f.appliedRoles.map((r: UserRole) => userRoleLabel(r)).join(', ')}`
    )
  }
  if (f.appliedStatuses.length > 0) {
    segments.push(
      `Durum: ${f.appliedStatuses
        .map((s) => (s === 'active' ? 'Aktif' : 'Pasif'))
        .join(', ')}`
    )
  }
  if (f.appliedGenders.length > 0) {
    segments.push(
      `Cinsiyet: ${f.appliedGenders
        .map((g: UserGender) => USER_GENDER_LABELS[g])
        .join(', ')}`
    )
  }
  if (f.appliedDepartment !== 'all') {
    segments.push(`Bölüm: ${f.appliedDepartment}`)
  }
  if (f.appliedAgeMin != null) {
    segments.push(`Yaş ≥ ${f.appliedAgeMin}`)
  }
  if (f.appliedAgeMax != null) {
    segments.push(`Yaş ≤ ${f.appliedAgeMax}`)
  }

  if (segments.length === 0) {
    return (
      <p className='text-xs text-muted-foreground'>
        <span className='font-medium text-foreground'>Uygulanan: </span>
        Tüm kayıtlar (filtre yok).
      </p>
    )
  }

  return (
    <p className='text-xs text-muted-foreground'>
      <span className='font-medium text-foreground'>Uygulanan: </span>
      {segments.join(' · ')}
    </p>
  )
}
