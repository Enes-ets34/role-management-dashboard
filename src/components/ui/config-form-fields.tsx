import type { FieldValues } from 'react-hook-form'
import { FormField } from '@/components/ui/form-field'
import type { FieldConfig } from '@/components/ui/form.types'

export type ConfigFormFieldsProps<T extends FieldValues> = {
  fields: FieldConfig<T>[]
  idPrefix: string
}

export function ConfigFormFields<T extends FieldValues>({
  fields,
  idPrefix,
}: ConfigFormFieldsProps<T>) {
  return (
    <>
      {fields.map((config, index) => (
        <FormField<T>
          key={`${idPrefix}-${String(config.name)}-${index}`}
          config={config}
          idPrefix={idPrefix}
        />
      ))}
    </>
  )
}
