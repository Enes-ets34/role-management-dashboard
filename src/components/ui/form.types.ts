import type { RefObject } from 'react'
import type { FieldPath, FieldValues } from 'react-hook-form'
import type { SelectOption } from '@/components/ui/select'

export type PrimitiveFieldType =
  | 'text'
  | 'email'
  | 'password'
  | 'number'
  | 'select'
  | 'checkbox'

export type CompositeFieldType = 'permissionGroup'

export type FieldTypeTag = PrimitiveFieldType | CompositeFieldType

export const FIELD_TYPE: { [K in FieldTypeTag]: K } = {
  text: 'text',
  email: 'email',
  password: 'password',
  number: 'number',
  select: 'select',
  checkbox: 'checkbox',
  permissionGroup: 'permissionGroup',
}

export const FIELD_DOM_ID = {
  permissionPrefix: 'perm',
} as const

export type TextFieldConfig<T extends FieldValues> = {
  type: 'text'
  name: FieldPath<T>
  label: string
  autoComplete?: string
  hint?: string
  required?: boolean
  hideLabel?: boolean
  disabled?: boolean
  className?: string
  assignInputRef?: RefObject<HTMLInputElement | null>
}

export type EmailFieldConfig<T extends FieldValues> = {
  type: 'email'
  name: FieldPath<T>
  label: string
  autoComplete?: string
  hint?: string
  required?: boolean
  hideLabel?: boolean
  disabled?: boolean
  className?: string
  assignInputRef?: RefObject<HTMLInputElement | null>
}

export type PasswordFieldConfig<T extends FieldValues> = {
  type: 'password'
  name: FieldPath<T>
  label: string
  autoComplete?: string
  hint?: string
  required?: boolean
  hideLabel?: boolean
  disabled?: boolean
  className?: string
  assignInputRef?: RefObject<HTMLInputElement | null>
}

export type NumberFieldConfig<T extends FieldValues> = {
  type: 'number'
  name: FieldPath<T>
  label: string
  hint?: string
  required?: boolean
  hideLabel?: boolean
  disabled?: boolean
  className?: string
  min?: number
  max?: number
  step?: number | 'any'
}

export type SelectFieldConfig<T extends FieldValues> = {
  type: 'select'
  name: FieldPath<T>
  label: string
  options: SelectOption<string>[]
  required?: boolean
  hint?: string
  disabled?: boolean
  hideLabel?: boolean
}

export type CheckboxFieldConfig<T extends FieldValues> = {
  type: 'checkbox'
  name: FieldPath<T>
  label: string
  hint?: string
  disabled?: boolean
  hideLabel?: boolean
}

export type PermissionGroupFieldConfig<T extends FieldValues> = {
  type: 'permissionGroup'
  name: FieldPath<T>
  legend: string
  hint: string
  hintId: string
  errorId: string
  permissions: readonly string[]
  labels: Record<string, string>
}

export type FieldConfig<T extends FieldValues> =
  | TextFieldConfig<T>
  | EmailFieldConfig<T>
  | PasswordFieldConfig<T>
  | NumberFieldConfig<T>
  | SelectFieldConfig<T>
  | CheckboxFieldConfig<T>
  | PermissionGroupFieldConfig<T>

export type FormFieldConfig<T extends FieldValues> = FieldConfig<T>
