import { useRef, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Dialog } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Select } from '@/components/ui/select'
import { newUserInputSchema } from '../schemas/user.schema'
import {
  type NewUserInput,
  type UserPermission,
  type UserRole,
  USER_PERMISSIONS,
  USER_ROLES,
} from '../types/user.types'

const PERM_LABELS: Record<UserPermission, string> = {
  read: 'Okuma',
  write: 'Yazma',
  delete: 'Silme',
  manage_users: 'Kullanıcı yönetimi',
}

const roleOptions = USER_ROLES.map((r) => ({ value: r, label: r }))

export type UserFormModalProps = {
  open: boolean
  onClose: () => void
  onSubmit: (data: NewUserInput) => Promise<void>
}

export function UserFormModal({ open, onClose, onSubmit }: UserFormModalProps) {
  const nameRef = useRef<HTMLInputElement>(null)
  const [rootError, setRootError] = useState<string | null>(null)

  const form = useForm<NewUserInput>({
    resolver: zodResolver(newUserInputSchema),
    defaultValues: {
      name: '',
      email: '',
      role: 'Patient',
      isActive: true,
      permissions: [],
    },
  })

  const { control, handleSubmit, register, reset, formState } = form
  const { ref: nameFieldRef, ...nameFieldProps } = register('name')
  const { ref: emailFieldRef, ...emailFieldProps } = register('email')

  const closeModal = () => {
    reset()
    setRootError(null)
    onClose()
  }

  const submit = handleSubmit(async (data) => {
    setRootError(null)
    try {
      await onSubmit(data)
      reset()
      setRootError(null)
      onClose()
    } catch (e) {
      setRootError(
        typeof e === 'string'
          ? e
          : e instanceof Error
            ? e.message
            : 'Kayıt başarısız'
      )
    }
  })

  return (
    <Dialog
      open={open}
      onClose={closeModal}
      title='Yeni kullanıcı'
      description='Ad, e-posta, rol ve izinleri girin. Zorunlu alanlar işaretlenmiştir.'
      initialFocus={nameRef}
    >
      <form
        onSubmit={submit}
        className='space-y-5'
        noValidate
        aria-label='Yeni kullanıcı formu'
        aria-describedby={rootError ? 'user-form-root-error' : undefined}
      >
        <Input
          id='new-user-name'
          label='Ad soyad'
          autoComplete='name'
          required
          error={formState.errors.name?.message}
          {...nameFieldProps}
          ref={(el) => {
            nameFieldRef(el)
            nameRef.current = el
          }}
        />

        <Input
          id='new-user-email'
          label='E-posta'
          type='email'
          autoComplete='email'
          required
          error={formState.errors.email?.message}
          {...emailFieldProps}
          ref={emailFieldRef}
        />

        <Controller
          name='role'
          control={control}
          render={({ field, fieldState }) => (
            <Select<UserRole>
              id='new-user-role'
              label='Rol'
              value={field.value}
              onChange={(v) => field.onChange(v)}
              options={roleOptions}
              required
              error={fieldState.error?.message}
            />
          )}
        />

        <Controller
          name='isActive'
          control={control}
          render={({ field }) => (
            <Checkbox
              id='new-user-active'
              label='Hesap aktif'
              checked={field.value}
              onChange={(e) => field.onChange(e.target.checked)}
              onBlur={field.onBlur}
            />
          )}
        />

        <Controller
          name='permissions'
          control={control}
          render={({ field, fieldState }) => (
            <fieldset
              className='space-y-2 rounded-xl border border-border p-4'
              aria-invalid={fieldState.error ? true : undefined}
              aria-describedby={
                fieldState.error?.message
                  ? 'perm-hint permissions-error'
                  : 'perm-hint'
              }
            >
              <legend className='px-1 text-sm font-medium text-foreground'>
                İzinler
              </legend>
              <p className='text-xs text-muted-foreground' id='perm-hint'>
                En az bir izin seçin.
              </p>
              <div className='space-y-2'>
                {USER_PERMISSIONS.map((p) => {
                  const id = `perm-${p}`
                  return (
                    <Checkbox
                      key={p}
                      id={id}
                      label={PERM_LABELS[p]}
                      aria-describedby={
                        fieldState.error?.message
                          ? 'perm-hint permissions-error'
                          : 'perm-hint'
                      }
                      aria-invalid={fieldState.error ? true : undefined}
                      checked={field.value.includes(p)}
                      onChange={(e) => {
                        const checked = e.target.checked
                        const next = checked
                          ? [...field.value, p]
                          : field.value.filter((x) => x !== p)
                        field.onChange(next)
                      }}
                    />
                  )
                })}
                {fieldState.error?.message ? (
                  <p
                    id='permissions-error'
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

        {rootError ? (
          <p
            id='user-form-root-error'
            className='text-sm text-destructive'
            role='alert'
            aria-live='assertive'
          >
            {rootError}
          </p>
        ) : null}

        <div className='flex justify-end gap-2 pt-2'>
          <Button type='button' variant='secondary' onClick={closeModal}>
            Vazgeç
          </Button>
          <Button type='submit' disabled={formState.isSubmitting}>
            {formState.isSubmitting ? 'Kaydediliyor…' : 'Kaydet'}
          </Button>
        </div>
      </form>
    </Dialog>
  )
}
