import { Select } from '@/components/ui/select'
import { type UserRole, USER_ROLES } from '../types/user.types'

export type RoleFilterValue = 'all' | UserRole

export type RoleFilterProps = {
  id?: string
  value: RoleFilterValue
  onChange: (value: RoleFilterValue) => void
  disabled?: boolean
}

const options: { value: RoleFilterValue; label: string }[] = [
  { value: 'all', label: 'Tüm roller' },
  ...USER_ROLES.map((r) => ({ value: r, label: r })),
]

export function RoleFilter({
  id = 'role-filter',
  value,
  onChange,
  disabled,
}: RoleFilterProps) {
  return (
    <div className='w-full min-w-[11rem] sm:w-48'>
      <Select<RoleFilterValue>
        id={id}
        label='Rol filtresi'
        value={value}
        onChange={onChange}
        options={options}
        disabled={disabled}
      />
    </div>
  )
}
