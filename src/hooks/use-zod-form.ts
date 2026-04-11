import type { z } from 'zod'
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type Resolver,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'

export function useZodForm<T extends FieldValues>(
  schema: z.ZodType<T>,
  defaultValues: DefaultValues<T>
) {
  return useForm<T>({
    resolver: zodResolver(schema as never) as Resolver<T>,
    defaultValues,
  })
}
