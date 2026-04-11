import type { ReactNode } from 'react'
import type { z } from 'zod'
import {
  FormProvider,
  useForm,
  type DefaultValues,
  type FieldValues,
  type Resolver,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { cn } from '@/lib/utils'
import { ConfigFormFields } from '@/components/ui/config-form-fields'
import type { FieldConfig } from '@/components/ui/form.types'

export type FormProps<T extends FieldValues> = {
  schema: z.ZodType<T>
  defaultValues: DefaultValues<T>
  onSubmit: SubmitHandler<T>
  fields: FieldConfig<T>[]
  idPrefix?: string
  className?: string
  formClassName?: string
  children?: ReactNode | ((methods: UseFormReturn<T>) => ReactNode)
  noValidate?: boolean
  'aria-label'?: string
  'aria-describedby'?: string
}

export function Form<T extends FieldValues>({
  schema,
  defaultValues,
  onSubmit,
  fields,
  idPrefix = 'form',
  className,
  formClassName,
  children,
  noValidate = true,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
}: FormProps<T>) {
  const methods = useForm<T>({
    resolver: zodResolver(schema as never) as Resolver<T>,
    defaultValues,
  })

  return (
    <FormProvider {...methods}>
      <div className={className}>
        <form
          className={cn('space-y-4', formClassName)}
          onSubmit={methods.handleSubmit(onSubmit)}
          noValidate={noValidate}
          aria-label={ariaLabel}
          aria-describedby={ariaDescribedBy}
        >
          <ConfigFormFields<T> fields={fields} idPrefix={idPrefix} />
          {typeof children === 'function' ? children(methods) : children}
        </form>
      </div>
    </FormProvider>
  )
}
