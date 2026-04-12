import { Checkbox } from '@/components/ui/checkbox'
import { FIELD_TYPE, type PrimitiveFieldType } from '@/components/ui/form.types'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'

export const REGISTRY_FIELD_TYPES = [
  FIELD_TYPE.text,
  FIELD_TYPE.email,
  FIELD_TYPE.password,
  FIELD_TYPE.number,
  FIELD_TYPE.select,
  FIELD_TYPE.checkbox,
] as const satisfies readonly PrimitiveFieldType[]

export type RegistryLookupType = PrimitiveFieldType

type RegistryMap = {
  text: typeof Input
  email: typeof Input
  password: typeof Input
  number: typeof Input
  select: typeof Select
  checkbox: typeof Checkbox
}

export const FIELD_COMPONENT_REGISTRY: RegistryMap = {
  [FIELD_TYPE.text]: Input,
  [FIELD_TYPE.email]: Input,
  [FIELD_TYPE.password]: Input,
  [FIELD_TYPE.number]: Input,
  [FIELD_TYPE.select]: Select,
  [FIELD_TYPE.checkbox]: Checkbox,
}

export type RegistryTextFieldComponent = RegistryMap['text']

export function getFieldComponent<T extends RegistryLookupType>(
  type: T
): RegistryMap[T] {
  return FIELD_COMPONENT_REGISTRY[type]
}
