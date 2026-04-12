import { useAppSelector } from '@/app/hooks'
import { selectUsersListAppliedFilters } from '../store/users.selectors'

const GENDER_TR: Record<string, string> = {
  Male: 'Erkek',
  Female: 'Kadın',
  Other: 'Diğer',
}

export function AppliedFiltersSummary() {
  const f = useAppSelector(selectUsersListAppliedFilters)

  const segments: string[] = []
  if (f.appliedSearch.trim()) {
    segments.push(`Arama: "${f.appliedSearch.trim()}"`)
  }
  if (f.appliedRoles.length > 0) {
    segments.push(`Rol: ${f.appliedRoles.join(', ')}`)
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
      `Cinsiyet: ${f.appliedGenders.map((g) => GENDER_TR[g] ?? g).join(', ')}`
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
