import { Fragment, type ReactElement } from 'react'
import {
  Controller,
  type Control,
  type FieldValues,
  type UseFormRegister,
  type UseFormStateReturn,
} from 'react-hook-form'
import { cn } from '@/lib/utils'
import {
  getFieldComponent,
  type RegistryTextFieldComponent,
} from '@/components/ui/form-field-registry'
import {
  FIELD_DOM_ID,
  FIELD_TYPE,
  type FieldConfig,
} from '@/components/ui/form.types'
import type { InputProps } from '@/components/ui/input'

export function fieldDomId(
  idPrefix: string,
  name: string,
  suffix = ''
): string {
  const base = `${idPrefix}-${String(name).replace(/\./g, '-')}`
  return suffix ? `${base}-${suffix}` : base
}

export type FieldAdapterContext<T extends FieldValues> = {
  idPrefix: string
  control: Control<T>
  register: UseFormRegister<T>
  formState: UseFormStateReturn<T>
}

type InputUiProps = InputProps

const ADAPT_RENDER_MODE = {
  element: 'element',
  node: 'node',
} as const

export type AdaptFieldResult = {
  key: string
} & (
  | {
      mode: (typeof ADAPT_RENDER_MODE)['element']
      Component: RegistryTextFieldComponent
      props: InputUiProps
    }
  | {
      mode: (typeof ADAPT_RENDER_MODE)['node']
      node: ReactElement
    }
)

export function adaptField<T extends FieldValues>(
  config: FieldConfig<T>,
  ctx: FieldAdapterContext<T>
): AdaptFieldResult {
  const { idPrefix, control, register, formState } = ctx
  const fid = (s?: string) => fieldDomId(idPrefix, String(config.name), s)

  switch (config.type) {
    case FIELD_TYPE.text:
    case FIELD_TYPE.email:
    case FIELD_TYPE.password: {
      const id = fid()
      const Component = getFieldComponent(config.type)
      const { ref: rhfRef, ...reg } = register(config.name)
      const error = formState.errors[config.name]?.message as string | undefined

      const props = {
        id,
        label: config.label,
        type: config.type,
        autoComplete: config.autoComplete,
        required: config.required,
        hideLabel: config.hideLabel,
        disabled: config.disabled,
        hint: config.hint,
        error,
        className: config.className,
        ...reg,
        ref: (el: HTMLInputElement | null) => {
          rhfRef(el)
          if (config.assignInputRef) {
            config.assignInputRef.current = el
          }
        },
      } as InputUiProps

      return {
        mode: ADAPT_RENDER_MODE.element,
        key: id,
        Component,
        props,
      }
    }

    case FIELD_TYPE.number: {
      const id = fid()
      const Component = getFieldComponent(FIELD_TYPE.number)
      const { ref: rhfRef, ...reg } = register(config.name)
      const error = formState.errors[config.name]?.message as string | undefined

      const props = {
        id,
        label: config.label,
        type: 'number',
        min: config.min,
        max: config.max,
        step: config.step,
        required: config.required,
        hideLabel: config.hideLabel,
        disabled: config.disabled,
        hint: config.hint,
        error,
        className: config.className,
        ...reg,
        ref: (el: HTMLInputElement | null) => {
          rhfRef(el)
        },
      } as InputUiProps

      return {
        mode: ADAPT_RENDER_MODE.element,
        key: id,
        Component,
        props,
      }
    }

    case FIELD_TYPE.select: {
      const SelectComponent = getFieldComponent(FIELD_TYPE.select)
      return {
        mode: ADAPT_RENDER_MODE.node,
        key: fid(),
        node: (
          <Controller
            name={config.name}
            control={control}
            render={({ field, fieldState }) => (
              <SelectComponent
                id={fid()}
                label={config.label}
                value={field.value}
                onChange={(v) => field.onChange(v)}
                options={config.options}
                required={config.required}
                hint={config.hint}
                disabled={config.disabled}
                hideLabel={config.hideLabel}
                error={fieldState.error?.message}
              />
            )}
          />
        ),
      }
    }

    case FIELD_TYPE.checkbox: {
      const CheckboxComponent = getFieldComponent(FIELD_TYPE.checkbox)
      return {
        mode: ADAPT_RENDER_MODE.node,
        key: fid(),
        node: (
          <Controller
            name={config.name}
            control={control}
            render={({ field }) => (
              <CheckboxComponent
                id={fid()}
                label={config.label}
                hint={config.hint}
                disabled={config.disabled}
                hideLabel={config.hideLabel}
                checked={field.value}
                onChange={(e) => field.onChange(e.target.checked)}
                onBlur={field.onBlur}
              />
            )}
          />
        ),
      }
    }

    case FIELD_TYPE.permissionGroup: {
      const CheckboxComponent = getFieldComponent(FIELD_TYPE.checkbox)
      return {
        mode: ADAPT_RENDER_MODE.node,
        key: fid(),
        node: (
          <Controller
            name={config.name}
            control={control}
            render={({ field, fieldState }) => (
              <fieldset
                className={cn('space-y-2 rounded-xl border border-border p-4')}
                aria-invalid={fieldState.error ? true : undefined}
                aria-describedby={
                  fieldState.error?.message
                    ? `${config.hintId} ${config.errorId}`
                    : config.hintId
                }
              >
                <legend className='px-1 text-sm font-medium text-foreground'>
                  {config.legend}
                </legend>
                <p className='text-xs text-muted-foreground' id={config.hintId}>
                  {config.hint}
                </p>
                <div className='space-y-2'>
                  {config.permissions.map((p) => {
                    const id = fid(`${FIELD_DOM_ID.permissionPrefix}-${p}`)
                    return (
                      <CheckboxComponent
                        key={p}
                        id={id}
                        label={config.labels[p] ?? p}
                        aria-describedby={
                          fieldState.error?.message
                            ? `${config.hintId} ${config.errorId}`
                            : config.hintId
                        }
                        aria-invalid={fieldState.error ? true : undefined}
                        checked={(field.value as string[]).includes(p)}
                        onChange={(e) => {
                          const checked = e.target.checked
                          const prev = field.value as string[]
                          const next = checked
                            ? [...prev, p]
                            : prev.filter((x) => x !== p)
                          field.onChange(next)
                        }}
                      />
                    )
                  })}
                  {fieldState.error?.message ? (
                    <p
                      id={config.errorId}
                      className='text-sm text-destructive'
                      role='alert'
                      aria-live='assertive'
                    >
                      {fieldState.error.message}
                    </p>
                  ) : null}
                </div>
              </fieldset>
            )}
          />
        ),
      }
    }
  }
}

export function renderAdaptedField(result: AdaptFieldResult): ReactElement {
  if (result.mode === ADAPT_RENDER_MODE.element) {
    const { Component, props, key } = result
    return <Component key={key} {...props} />
  }
  return <Fragment key={result.key}>{result.node}</Fragment>
}
