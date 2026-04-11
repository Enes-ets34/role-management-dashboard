import { useFormContext, type FieldValues } from 'react-hook-form'
import {
  adaptField,
  renderAdaptedField,
} from '@/components/ui/form-field-adapter'
import type { FieldConfig } from '@/components/ui/form.types'

export type FormFieldProps<T extends FieldValues> = {
  config: FieldConfig<T>
  idPrefix: string
}

export function FormField<T extends FieldValues>({
  config,
  idPrefix,
}: FormFieldProps<T>) {
  const { control, register, formState } = useFormContext<T>()
  const adapted = adaptField(config, {
    idPrefix,
    control,
    register,
    formState,
  })
  return renderAdaptedField(adapted)
}
