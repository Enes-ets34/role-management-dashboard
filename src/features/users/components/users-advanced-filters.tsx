import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

export type UsersAdvancedFiltersProps = {
  department: string
  onDepartmentChange: (v: string) => void
  departmentOptions: { value: string; label: string }[]
  ageMin: string
  ageMax: string
  onAgeMinChange: (v: string) => void
  onAgeMaxChange: (v: string) => void
  listAgeBoundsHint?: { min?: number; max?: number }
  disabled?: boolean
}

export function UsersAdvancedFilters({
  department,
  onDepartmentChange,
  departmentOptions,
  ageMin,
  ageMax,
  onAgeMinChange,
  onAgeMaxChange,
  listAgeBoundsHint,
  disabled,
}: UsersAdvancedFiltersProps) {
  const ageHint =
    listAgeBoundsHint?.min != null && listAgeBoundsHint?.max != null
      ? `Mevcut sayfa kayıtlarına göre örnek aralık: ${listAgeBoundsHint.min}–${listAgeBoundsHint.max} yaş`
      : 'Yaş aralığı isteğe bağlı; mock API ile sunucu tarafında filtrelenir.'

  return (
    <div className='flex flex-col gap-3'>
      <p className='text-xs font-medium uppercase tracking-wide text-muted-foreground'>
        Detaylı filtreler
      </p>
      <div className='flex flex-col gap-3 lg:flex-row lg:flex-wrap lg:items-end'>
        <div className='w-full min-w-[12rem] sm:min-w-[14rem] sm:max-w-xs sm:flex-1'>
          <Select<string>
            id='user-filter-department'
            label='Bölüm'
            value={department}
            onChange={onDepartmentChange}
            options={departmentOptions}
            disabled={disabled}
            hint='Liste + mevcut sayfa birleşimi'
            buttonClassName='h-8 rounded-md'
          />
        </div>
        <div className='flex w-full flex-col gap-1 sm:w-auto'>
          <div className='flex w-full flex-wrap gap-3 sm:flex-nowrap'>
            <div className='w-[calc(50%-0.375rem)] min-w-[6.5rem] sm:w-24'>
              <Input
                id='user-filter-age-min'
                label='Yaş min'
                type='number'
                className='!mt-0 h-8'
                inputMode='numeric'
                min={0}
                max={120}
                value={ageMin}
                onChange={(e) => onAgeMinChange(e.target.value)}
                disabled={disabled}
                placeholder='Min'
                hideLabel
                aria-label='Yaş minimum'
              />
            </div>
            <div className='w-[calc(50%-0.375rem)] min-w-[6.5rem] sm:w-24'>
              <Input
                id='user-filter-age-max'
                label='Yaş max'
                type='number'
                inputMode='numeric'
                min={0}
                className='!mt-0 h-8'
                max={120}
                value={ageMax}
                onChange={(e) => onAgeMaxChange(e.target.value)}
                disabled={disabled}
                placeholder='Max'
                hideLabel
                aria-label='Yaş maksimum'
              />
            </div>
          </div>
          <p className='mt-[2px] text-xs text-muted-foreground'>{ageHint}</p>
        </div>
      </div>
    </div>
  )
}
